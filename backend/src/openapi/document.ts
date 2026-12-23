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
  },
});
