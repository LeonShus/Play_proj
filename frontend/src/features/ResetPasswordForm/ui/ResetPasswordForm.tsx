import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { useResetPassword } from "@/shared/api/auth";
import { Button, FormField, Input, Link, Stack, useToast } from "@/shared/ui/windows95";

const resetPasswordSchema = z
  .object({
    password: z.string().min(12, "Пароль должен содержать минимум 12 символов"),
    passwordConfirmation: z.string().min(12, "Повторите пароль"),
  })
  .refine((value) => value.password === value.passwordConfirmation, {
    path: ["passwordConfirmation"],
    message: "Пароли не совпадают",
  });

type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

export function ResetPasswordForm() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const mutation = useResetPassword();
  const { error: showError } = useToast();
  const token = searchParams.get("token") ?? "";
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", passwordConfirmation: "" },
  });

  const onSubmit = async (values: ResetPasswordValues) => {
    if (!token) {
      showError("Ссылка восстановления неполная или повреждена.", { title: "Недействительная ссылка" });
      return;
    }

    try {
      await mutation.mutateAsync({ data: { token, ...values } });
      void navigate("/login", { replace: true, state: { passwordReset: true } });
    } catch {
      showError("Ссылка восстановления недействительна или уже истекла.", {
        title: "Не удалось изменить пароль",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack align="stretch" gap="md">
        {!token ? <p>В ссылке восстановления отсутствует токен.</p> : null}
        <FormField error={errors.password?.message} label="Новый пароль" required>
          <Input autoComplete="new-password" type="password" {...register("password")} />
        </FormField>
        <FormField error={errors.passwordConfirmation?.message} label="Повторите пароль" required>
          <Input autoComplete="new-password" type="password" {...register("passwordConfirmation")} />
        </FormField>
        <Button disabled={isSubmitting || mutation.isPending || !token} type="submit">
          {mutation.isPending ? "Сохраняем…" : "Сохранить пароль"}
        </Button>
        <Link to="/login" underline="hover">
          Вернуться ко входу
        </Link>
      </Stack>
    </form>
  );
}
