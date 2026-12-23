import { ForgotPasswordForm } from "@/features/ForgotPasswordForm";

import { AuthPageShell } from "../auth/ui/AuthPageShell";

export function ForgotPasswordPage() {
  return (
    <AuthPageShell title="Восстановление пароля">
      <ForgotPasswordForm />
    </AuthPageShell>
  );
}
