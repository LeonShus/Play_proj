import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { useRegister } from "@/shared/api/auth";
import { Button, FormField, Input, Link, Stack, useToast } from "@/shared/ui/windows95";

const registerSchema = z
  .object({
    name: z.string().trim().min(1, "Введите имя").max(120, "Имя слишком длинное"),
    email: z.string().trim().email("Введите корректный email"),
    password: z.string().min(12, "Пароль должен содержать минимум 12 символов"),
    passwordConfirmation: z.string().min(12, "Повторите пароль"),
  })
  .refine((value) => value.password === value.passwordConfirmation, {
    path: ["passwordConfirmation"],
    message: "Пароли не совпадают",
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export type RegisterFormProps = {
  onSuccess?: () => void | Promise<void>;
};

export function RegisterForm({ onSuccess }: RegisterFormProps) {
  const mutation = useRegister();
  const { error: showError } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", passwordConfirmation: "" },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      await mutation.mutateAsync({ data: values });
      await onSuccess?.();
    } catch {
      showError("Не удалось создать аккаунт. Возможно, такой email уже зарегистрирован.", {
        title: "Ошибка регистрации",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack align="stretch" gap="md">
        <FormField error={errors.name?.message} label="Имя" required>
          <Input autoComplete="name" type="text" {...register("name")} />
        </FormField>
        <FormField error={errors.email?.message} label="Email" required>
          <Input autoComplete="email" type="email" {...register("email")} />
        </FormField>
        <FormField error={errors.password?.message} label="Пароль" required>
          <Input autoComplete="new-password" type="password" {...register("password")} />
        </FormField>
        <FormField error={errors.passwordConfirmation?.message} label="Повторите пароль" required>
          <Input autoComplete="new-password" type="password" {...register("passwordConfirmation")} />
        </FormField>
        <Button disabled={isSubmitting || mutation.isPending} type="submit">
          {mutation.isPending ? "Создаём аккаунт…" : "Зарегистрироваться"}
        </Button>
        <Link to="/login" underline="hover">
          Уже есть аккаунт? Войти
        </Link>
      </Stack>
    </form>
  );
}
