import { createBrowserRouter } from "react-router-dom";

import { App } from "../App";
import { AuthLayout } from "../layouts/AuthLayout";
import { HomePage } from "../../pages/home/page";
import { LoginPage } from "../../pages/login/page";
import { RegisterPage } from "../../pages/register/page";
import { ForgotPasswordPage } from "../../pages/forgot-password/page";
import { ResetPasswordPage } from "../../pages/reset-password/page";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        element: <AuthLayout mode="protected" />,
        children: [{ index: true, element: <HomePage /> }],
      },
      {
        element: <AuthLayout mode="guest" />,
        children: [
          { path: "login", element: <LoginPage /> },
          { path: "register", element: <RegisterPage /> },
          { path: "forgot-password", element: <ForgotPasswordPage /> },
          { path: "reset-password", element: <ResetPasswordPage /> },
        ],
      },
    ],
  },
]);
