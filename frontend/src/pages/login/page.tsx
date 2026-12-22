import { Navigate, useNavigate } from "react-router-dom";

import { useGetCurrentUser } from "@/shared/api/auth";
import { Header, Paper, Spinner } from "@/shared/ui/windows95";
import { LoginForm } from "@/features/LoginForm";

import { StyledLoginBody, StyledLoginPage, StyledLoginWindow } from "./ui/styled";

export function LoginPage() {
  const navigate = useNavigate();
  const currentUserQuery = useGetCurrentUser({ query: { retry: false } });

  if (currentUserQuery.isPending) {
    return (
      <StyledLoginPage>
        <StyledLoginWindow>
          <Paper padding="lg">
            <Spinner aria-label="Проверяем текущую сессию" label="Проверяем сессию…" />
          </Paper>
        </StyledLoginWindow>
      </StyledLoginPage>
    );
  }

  if (currentUserQuery.data?.data.user) {
    return <Navigate replace to="/" />;
  }

  return (
    <StyledLoginPage>
      <StyledLoginWindow>
        <Paper padding="none">
          <Header title="Вход в систему" />
          <StyledLoginBody>
            <LoginForm onSuccess={() => navigate("/", { replace: true })} />
          </StyledLoginBody>
        </Paper>
      </StyledLoginWindow>
    </StyledLoginPage>
  );
}
