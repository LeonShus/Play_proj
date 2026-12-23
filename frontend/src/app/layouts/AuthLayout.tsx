import { Navigate, Outlet } from "react-router-dom";

import { useGetCurrentUser } from "@/shared/api/auth";
import { Spinner } from "@/shared/ui/windows95";
import { ApiError } from "@/shared/api/http";

type AuthLayoutMode = "protected" | "guest";

export function AuthLayout({ mode }: { mode: AuthLayoutMode }) {
  const currentUserQuery = useGetCurrentUser({ query: { retry: false } });
  const isAuthenticated = Boolean(currentUserQuery.data?.data.user);

  if (currentUserQuery.isPending) {
    return <Spinner aria-label="Проверяем текущую сессию" label="Проверяем сессию…" />;
  }

  if (currentUserQuery.error && !(currentUserQuery.error instanceof ApiError && currentUserQuery.error.status === 401)) {
    return (
      <main>
        <p>Не удалось проверить сессию.</p>
        <button type="button" onClick={() => void currentUserQuery.refetch()}>
          Повторить
        </button>
      </main>
    );
  }

  if (mode === "protected" && !isAuthenticated) {
    return <Navigate replace to="/login" />;
  }

  if (mode === "guest" && isAuthenticated) {
    return <Navigate replace to="/" />;
  }

  return <Outlet />;
}
