import { Outlet } from "react-router-dom";

import { LayoutProvider } from "./providers/LayoutProvider";

export function App() {
  return (
    <LayoutProvider>
      <Outlet />
    </LayoutProvider>
  );
}
