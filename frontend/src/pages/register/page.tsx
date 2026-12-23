import { useNavigate } from "react-router-dom";

import { RegisterForm } from "@/features/RegisterForm";

import { AuthPageShell } from "../auth/ui/AuthPageShell";

export function RegisterPage() {
  const navigate = useNavigate();

  return (
    <AuthPageShell title="Регистрация">
      <RegisterForm onSuccess={() => navigate("/", { replace: true })} />
    </AuthPageShell>
  );
}
