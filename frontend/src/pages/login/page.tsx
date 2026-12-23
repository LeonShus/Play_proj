import { useNavigate } from "react-router-dom";

import { LoginForm } from "@/features/LoginForm";
import { Header, Paper } from "@/shared/ui/windows95";

import { StyledLoginBody, StyledLoginPage, StyledLoginWindow } from "./ui/styled";

export function LoginPage() {
  const navigate = useNavigate();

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
