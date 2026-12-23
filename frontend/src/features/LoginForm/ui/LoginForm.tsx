import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { useSignIn } from "@/shared/api/auth";
import { FormField, Input, Link, Stack, useToast } from "@/shared/ui/windows95";

import { StyledLoginForm, StyledSubmitButton } from "./styled";

const loginSchema = z.object({
  email: z.string().trim().email("Введите корректный email"),
  password: z.string().min(1, "Введите пароль"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export type LoginFormProps = {
  onSuccess?: () => void | Promise<void>;
};

export function LoginForm({ onSuccess }: LoginFormProps) {
  const mutation = useSignIn();
  const { error: showError } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      await mutation.mutateAsync({ data: values });
      await onSuccess?.();
    } catch {
      showError("Не удалось выполнить вход. Проверьте email и пароль.", {
        title: "Ошибка входа",
      });
    }
  };

  return (
    <StyledLoginForm onSubmit={handleSubmit(onSubmit)}>
      <Stack align="stretch" gap="md">
        <FormField error={errors.email?.message} label="Email" required>
          <Input autoComplete="email" type="email" {...register("email")} />
        </FormField>
        <FormField error={errors.password?.message} label="Пароль" required>
          <Input autoComplete="current-password" type="password" {...register("password")} />
        </FormField>
        <StyledSubmitButton disabled={isSubmitting || mutation.isPending} type="submit">
          {mutation.isPending ? "Выполняем вход…" : "Войти"}
        </StyledSubmitButton>
        <Stack align="center" direction="row" justify="between" gap="sm">
          <Link to="/register" underline="hover">
            Зарегистрироваться
          </Link>
          <Link to="/forgot-password" underline="hover">
            Забыли пароль?
          </Link>
        </Stack>
      </Stack>
    </StyledLoginForm>
  );
}
