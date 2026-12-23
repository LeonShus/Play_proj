import { ResetPasswordForm } from "@/features/ResetPasswordForm";

import { AuthPageShell } from "../auth/ui/AuthPageShell";

export function ResetPasswordPage() {
  return (
    <AuthPageShell title="Новый пароль">
      <ResetPasswordForm />
    </AuthPageShell>
  );
}
