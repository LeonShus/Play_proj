import { createBrowserRouter } from "react-router-dom";

import { App } from "../App";
import { HomePage } from "../../pages/home/page";
import { LoginPage } from "../../pages/login/page";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "login", element: <LoginPage /> },
    ],
  },
]);
