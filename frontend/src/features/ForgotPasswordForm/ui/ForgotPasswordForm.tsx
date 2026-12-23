import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { useForgotPassword } from "@/shared/api/auth";
import { Button, FormField, Input, Link, Stack, useToast } from "@/shared/ui/windows95";

const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Введите корректный email"),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export function ForgotPasswordForm() {
  const mutation = useForgotPassword();
  const { error: showError } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: ForgotPasswordValues) => {
    try {
      await mutation.mutateAsync({ data: values });
    } catch {
      showError("Не удалось отправить письмо. Попробуйте ещё раз позже.", {
        title: "Ошибка восстановления",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack align="stretch" gap="md">
        {mutation.isSuccess ? (
          <p>Если аккаунт с таким email существует, мы отправили инструкции на почту.</p>
        ) : null}
        <FormField error={errors.email?.message} label="Email" required>
          <Input autoComplete="email" type="email" {...register("email")} />
        </FormField>
        <Button disabled={isSubmitting || mutation.isPending} type="submit">
          {mutation.isPending ? "Отправляем…" : "Отправить ссылку"}
        </Button>
        <Link to="/login" underline="hover">
          Вернуться ко входу
        </Link>
      </Stack>
    </form>
  );
}
