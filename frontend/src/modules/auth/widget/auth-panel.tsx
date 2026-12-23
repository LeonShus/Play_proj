import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { LoginForm } from "@/features/LoginForm";
import { RegisterForm } from "@/features/RegisterForm";
import {
  getGetCurrentUserQueryKey,
  useGetCurrentUser,
  useSignOut,
} from "@/shared/api/auth";
import { getGetUsersQueryKey } from "@/shared/api/users";
import type { GetCurrentUser200User } from "@/generated/model";

type AuthMode = "sign-in" | "register";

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
        <LoginForm onSuccess={refreshAfterAuth} />
      ) : (
        <RegisterForm onSuccess={refreshAfterAuth} />
      )}
    </AuthFormShell>
  );
}
