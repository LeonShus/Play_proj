import { createDocument } from "zod-openapi";

import { healthResponseSchema, readyResponseSchema } from "../schemas/health.schema.js";
import {
  forgotPasswordSchema,
  passwordResetRequestResponseSchema,
  passwordResetResponseSchema,
  registerSchema,
  resetPasswordSchema,
  signInSchema,
} from "../schemas/auth.schema.js";
import { userEnvelopeSchema, usersEnvelopeSchema } from "../schemas/user.schema.js";
import { usersQuerySchema } from "../schemas/user.schema.js";
import {
  confirmResponseSchema,
  draftEnvelopeSchema,
  editableDraftPayloadSchema,
  apiErrorResponseSchema,
} from "../modules/shopping-tracker/schemas/expense-draft.schema.js";

const apiErrorResponse = (description = "API error") => ({
  description,
  content: { "application/json": { schema: apiErrorResponseSchema } },
});

export const apiDocument = createDocument({
  openapi: "3.1.0",
  info: {
    title: "Web application API",
    version: "0.1.0",
  },
  servers: [{ url: "http://localhost:3000" }],
  components: {
    securitySchemes: {
      sessionCookie: {
        type: "apiKey",
        in: "cookie",
        name: "session_token",
      },
    },
  },
  paths: {
    "/api/health": {
      get: {
        operationId: "getHealth",
        responses: {
          200: {
            description: "API process is healthy",
            content: {
              "application/json": { schema: healthResponseSchema },
            },
          },
        },
      },
    },
    "/api/ready": {
      get: {
        operationId: "getReadiness",
        responses: {
          200: {
            description: "API and database are ready",
            content: {
              "application/json": { schema: readyResponseSchema },
            },
          },
        },
      },
    },
    "/api/auth/register": {
      post: {
        operationId: "register",
        requestBody: {
          required: true,
          content: { "application/json": { schema: registerSchema } },
        },
        responses: {
          201: {
            description: "User created and session started",
            content: { "application/json": { schema: userEnvelopeSchema } },
          },
        },
      },
    },
    "/api/auth/sign-in": {
      post: {
        operationId: "signIn",
        requestBody: {
          required: true,
          content: { "application/json": { schema: signInSchema } },
        },
        responses: {
          200: {
            description: "Session started",
            content: { "application/json": { schema: userEnvelopeSchema } },
          },
        },
      },
    },
    "/api/auth/forgot-password": {
      post: {
        operationId: "forgotPassword",
        requestBody: {
          required: true,
          content: { "application/json": { schema: forgotPasswordSchema } },
        },
        responses: {
          202: {
            description: "Password reset request accepted",
            content: { "application/json": { schema: passwordResetRequestResponseSchema } },
          },
        },
      },
    },
    "/api/auth/reset-password": {
      post: {
        operationId: "resetPassword",
        requestBody: {
          required: true,
          content: { "application/json": { schema: resetPasswordSchema } },
        },
        responses: {
          200: {
            description: "Password reset successfully",
            content: { "application/json": { schema: passwordResetResponseSchema } },
          },
        },
      },
    },
    "/api/auth/sign-out": {
      post: {
        operationId: "signOut",
        responses: { 204: { description: "Session revoked" } },
      },
    },
    "/api/auth/me": {
      get: {
        operationId: "getCurrentUser",
        security: [{ sessionCookie: [] }],
        responses: {
          200: {
            description: "Current authenticated user",
            content: { "application/json": { schema: userEnvelopeSchema } },
          },
        },
      },
    },
    "/api/users/{id}": {
      get: {
        operationId: "getUser",
        security: [{ sessionCookie: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string", format: "uuid" },
          },
        ],
        responses: {
          200: {
            description: "User",
            content: { "application/json": { schema: userEnvelopeSchema } },
          },
        },
      },
    },
    "/api/users": {
      get: {
        operationId: "getUsers",
        security: [{ sessionCookie: [] }],
        parameters: [
          {
            name: "limit",
            in: "query",
            required: false,
            schema: { type: "integer", minimum: 1, maximum: 50, default: 50 },
          },
        ],
        responses: {
          200: {
            description: "Users",
            content: { "application/json": { schema: usersEnvelopeSchema } },
          },
        },
      },
    },
    "/api/shopping-tracker/expense-drafts/parse": {
      post: {
        operationId: "parseExpenseReceipt",
        security: [{ sessionCookie: [] }],
        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                required: ["file"],
                properties: {
                  file: { type: "string", format: "binary" },
                },
                additionalProperties: false,
              },
            },
          },
        },
        responses: {
          201: {
            description: "Expense draft created",
            content: { "application/json": { schema: draftEnvelopeSchema } },
          },
          400: apiErrorResponse("Invalid multipart request"),
          401: apiErrorResponse("Authentication required"),
          413: apiErrorResponse("Uploaded image is too large"),
          422: apiErrorResponse("Uploaded image or recognition result is invalid"),
          502: apiErrorResponse("Recognition provider failed"),
          504: apiErrorResponse("Recognition provider timed out"),
        },
      },
    },
    "/api/shopping-tracker/expense-drafts/{id}": {
      get: {
        operationId: "getExpenseDraft",
        security: [{ sessionCookie: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string", format: "uuid" },
          },
        ],
        responses: {
          200: {
            description: "Expense draft",
            content: { "application/json": { schema: draftEnvelopeSchema } },
          },
          401: apiErrorResponse("Authentication required"),
          404: apiErrorResponse("Draft was not found"),
        },
      },
      patch: {
        operationId: "updateExpenseDraft",
        security: [{ sessionCookie: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string", format: "uuid" },
          },
        ],
        requestBody: {
          required: true,
          content: { "application/json": { schema: editableDraftPayloadSchema } },
        },
        responses: {
          200: {
            description: "Expense draft updated",
            content: { "application/json": { schema: draftEnvelopeSchema } },
          },
          400: apiErrorResponse("Invalid draft payload"),
          401: apiErrorResponse("Authentication required"),
          404: apiErrorResponse("Draft was not found"),
          409: apiErrorResponse("Draft cannot be changed"),
          422: apiErrorResponse("Category or payload is invalid"),
        },
      },
    },
    "/api/shopping-tracker/expense-drafts/{id}/confirm": {
      post: {
        operationId: "confirmExpenseDraft",
        security: [{ sessionCookie: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string", format: "uuid" },
          },
        ],
        responses: {
          201: {
            description: "Expense created from draft",
            content: { "application/json": { schema: confirmResponseSchema } },
          },
          200: {
            description: "Previously confirmed expense returned",
            content: { "application/json": { schema: confirmResponseSchema } },
          },
          401: apiErrorResponse("Authentication required"),
          404: apiErrorResponse("Draft was not found"),
          409: apiErrorResponse("Draft cannot be confirmed"),
          422: apiErrorResponse("Draft payload or category is invalid"),
        },
      },
    },
  },
});
