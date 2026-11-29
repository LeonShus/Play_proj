import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { z } from "zod";

import {
  getGetCurrentUserQueryKey,
  useGetCurrentUser,
  useRegister,
  useSignIn,
  useSignOut,
} from "@/shared/api/auth";
import { getGetUsersQueryKey } from "@/shared/api/users";
import type { GetCurrentUser200User } from "@/generated/model";

// Локальные схемы уточняют пользовательский ввод до отправки в API.
const signInSchema = z.object({
  email: z.string().trim().email("Введите корректный email"),
  password: z.string().min(1, "Введите пароль"),
});

const registerSchema = z.object({
  name: z.string().trim().min(1, "Введите имя").max(120, "Имя слишком длинное"),
  email: z.string().trim().email("Введите корректный email"),
  birthDay: z
    .string()
    .refine(
      (value) => value === "" || /^\d{4}-\d{2}-\d{2}$/.test(value),
      "Введите корректную дату",
    ),
  password: z.string().min(12, "Пароль должен содержать минимум 12 символов"),
});

// Формы используют типы, выведенные непосредственно из Zod-схем.
type SignInFormValues = z.infer<typeof signInSchema>;
type RegisterFormValues = z.infer<typeof registerSchema>;

type AuthMode = "sign-in" | "register";

function FieldError({ message }: { message?: string }) {
  return message ? <p className="mt-1 text-sm text-red-600">{message}</p> : null;
}

// Общий каркас переключаемых состояний авторизации.
function AuthFormShell({
  mode,
  onModeChange,
  children,
}: {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            Account
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">
            {mode === "sign-in" ? "Вход в аккаунт" : "Создание аккаунта"}
          </h2>
        </div>
        <button
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
          onClick={() => onModeChange(mode === "sign-in" ? "register" : "sign-in")}
          type="button"
        >
          {mode === "sign-in" ? "Регистрация" : "У меня уже есть аккаунт"}
        </button>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

// Форма входа отправляет данные через сгенерированный TanStack Query-мутатор.
function SignInForm({ onSuccess }: { onSuccess: () => Promise<void> }) {
  const mutation = useSignIn();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: SignInFormValues) => {
    // После успешного входа обновляем сессию и связанные запросы.
    try {
      await mutation.mutateAsync({ data: values });
      await onSuccess();
    } catch {
      // Ошибка уже доступна в mutation.error и отображается ниже формы.
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <label className="block text-sm font-medium text-slate-700">
        Email
        <input
          autoComplete="email"
          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          type="email"
          {...register("email")}
        />
        <FieldError message={errors.email?.message} />
      </label>
      <label className="block text-sm font-medium text-slate-700">
        Пароль
        <input
          autoComplete="current-password"
          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          type="password"
          {...register("password")}
        />
        <FieldError message={errors.password?.message} />
      </label>
      {mutation.isError ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          Не удалось выполнить вход. Проверьте email и пароль.
        </p>
      ) : null}
      <button
        className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isSubmitting || mutation.isPending}
        type="submit"
      >
        {mutation.isPending ? "Выполняем вход…" : "Войти"}
      </button>
    </form>
  );
}

// Форма регистрации нормализует пустой день рождения в undefined.
function RegisterForm({ onSuccess }: { onSuccess: () => Promise<void> }) {
  const mutation = useRegister();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", birthDay: "", password: "" },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    // Регистрация сразу создаёт серверную cookie-сессию.
    try {
      await mutation.mutateAsync({
        data: {
          ...values,
          birthDay: values.birthDay || undefined,
        },
      });
      await onSuccess();
    } catch {
      // Ошибка уже доступна в mutation.error и отображается ниже формы.
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <label className="block text-sm font-medium text-slate-700">
        Имя
        <input
          autoComplete="name"
          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          type="text"
          {...register("name")}
        />
        <FieldError message={errors.name?.message} />
      </label>
      <label className="block text-sm font-medium text-slate-700">
        Email
        <input
          autoComplete="email"
          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          type="email"
          {...register("email")}
        />
        <FieldError message={errors.email?.message} />
      </label>
      <label className="block text-sm font-medium text-slate-700">
        День рождения
        <input
          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          type="date"
          {...register("birthDay")}
        />
        <FieldError message={errors.birthDay?.message} />
      </label>
      <label className="block text-sm font-medium text-slate-700">
        Пароль
        <input
          autoComplete="new-password"
          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          type="password"
          {...register("password")}
        />
        <FieldError message={errors.password?.message} />
      </label>
      {mutation.isError ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          Не удалось создать аккаунт. Возможно, такой email уже зарегистрирован.
        </p>
      ) : null}
      <button
        className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isSubmitting || mutation.isPending}
        type="submit"
      >
        {mutation.isPending ? "Создаём аккаунт…" : "Зарегистрироваться"}
      </button>
    </form>
  );
}

// Состояние авторизованного пользователя и выход из текущей сессии.
function AuthenticatedState({
  user,
  onSignOut,
}: {
  user: GetCurrentUser200User;
  onSignOut: () => Promise<void>;
}) {
  const signOutMutation = useSignOut();

  const handleSignOut = async () => {
    await signOutMutation.mutateAsync();
    await onSignOut();
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm text-slate-500">Вы вошли как</p>
        <p className="mt-1 text-xl font-semibold text-slate-950">{user.name}</p>
        <p className="mt-1 text-sm text-slate-600">{user.email}</p>
      </div>
      <button
        className="rounded-xl border border-slate-300 px-4 py-2.5 font-semibold text-slate-700 transition hover:border-slate-400 disabled:opacity-60"
        disabled={signOutMutation.isPending}
        onClick={() => void handleSignOut()}
        type="button"
      >
        {signOutMutation.isPending ? "Выходим…" : "Выйти"}
      </button>
    </div>
  );
}

export function AuthPanel() {
  const [mode, setMode] = useState<AuthMode>("sign-in");
  const queryClient = useQueryClient();
  const currentUserQuery = useGetCurrentUser({ query: { retry: false } });

  // Инвалидируем только сессию и список пользователей после auth-операции.
  const refreshAfterAuth = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: getGetCurrentUserQueryKey() }),
      queryClient.invalidateQueries({ queryKey: getGetUsersQueryKey() }),
    ]);
  };

  // Если cookie-сессия действительна, вместо форм показываем текущий аккаунт.
  if (currentUserQuery.data?.data.user) {
    return (
      <section className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
        <AuthenticatedState user={currentUserQuery.data.data.user} onSignOut={refreshAfterAuth} />
      </section>
    );
  }

  return (
    <AuthFormShell mode={mode} onModeChange={setMode}>
      {mode === "sign-in" ? (
        <SignInForm onSuccess={refreshAfterAuth} />
      ) : (
        <RegisterForm onSuccess={refreshAfterAuth} />
      )}
    </AuthFormShell>
  );
}
