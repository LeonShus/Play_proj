import { useState } from "react";

import { useGetUsers } from "@/shared/api/users";
import { AuthPanel } from "@/modules/auth/widget/auth-panel";
import { Button, Paper, windows95Theme } from "@/shared/ui/windows95";

export function HomePage() {
  const [isPressed, setIsPressed] = useState(false);
  // Список пользователей приходит через стабильную API-точку модуля.
  const usersQuery = useGetUsers();
  const users = usersQuery.data?.data.users ?? [];

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 py-16 sm:px-10">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Users</p>
      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
        Пользователи приложения
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
        Данные загружены через API и TanStack Query.
      </p>

      {/* Авторизация и регистрация работают через cookie-сессию backend. */}
      <div className="mt-10">
        <AuthPanel />
      </div>

      <section
        className="mt-10 p-4"
        data-testid="windows95-button-showcase"
        style={{ backgroundColor: windows95Theme.colors.desktop }}
      >
        <Paper className="p-4">
          <p className="text-sm" style={{ color: windows95Theme.colors.buttonText }}>
            Windows 95 / Button states
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button>Normal</Button>
            <Button pressed={isPressed} onClick={() => setIsPressed((current) => !current)}>
              {isPressed ? "Pressed" : "Toggle"}
            </Button>
            <Button disabled>Disabled</Button>
            <Button className="min-w-[120px]">Tab to focus</Button>
          </div>
        </Paper>
      </section>

      {/* Отдельные состояния запроса не смешиваются с состоянием данных. */}
      {usersQuery.isPending ? (
        <p className="mt-10 text-slate-600">Загрузка пользователей…</p>
      ) : null}

      {usersQuery.isError ? (
        <p className="mt-10 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          Не удалось загрузить пользователей.
        </p>
      ) : null}

      {!usersQuery.isPending && !usersQuery.isError && users.length === 0 ? (
        <p className="mt-10 rounded-xl border border-slate-200 bg-white p-4 text-slate-600">
          Пользователей пока нет.
        </p>
      ) : null}

      {/* Список строится только после успешной загрузки данных. */}
      {users.length > 0 ? (
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {users.map((user) => (
            <li
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              key={user.id}
            >
              <h2 className="text-xl font-semibold text-slate-950">{user.name}</h2>
              <p className="mt-2 text-sm text-slate-600">{user.email}</p>
              <p className="mt-4 text-sm text-slate-500">
                Возраст: {user.age === null ? "не указан" : `${user.age} лет`}
              </p>
            </li>
          ))}
        </ul>
      ) : null}
    </main>
  );
}
