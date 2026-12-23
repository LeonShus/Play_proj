import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

import { getGetCurrentUserQueryKey, useGetCurrentUser, useSignOut } from "@/shared/api/auth";
import { useGetUsers } from "@/shared/api/users";
import { Button } from "@/shared/ui/windows95";

export function HomePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const currentUserQuery = useGetCurrentUser({ query: { retry: false } });
  const signOutMutation = useSignOut();
  // Список пользователей приходит через стабильную API-точку модуля.
  const usersQuery = useGetUsers();
  const users = usersQuery.data?.data.users ?? [];

  const handleSignOut = async () => {
    await signOutMutation.mutateAsync();
    queryClient.removeQueries({ queryKey: getGetCurrentUserQueryKey() });
    void navigate("/login", { replace: true });
  };

  return (
    <main>
      <header>
        <h1>HOME</h1>
        <div>
          {currentUserQuery.data?.data.user ? (
            <span>Вы вошли как {currentUserQuery.data.data.user.email}</span>
          ) : null}
          <Button disabled={signOutMutation.isPending} onClick={() => void handleSignOut()}>
            {signOutMutation.isPending ? "Выходим…" : "Выйти"}
          </Button>
        </div>
      </header>
      <div className="flex col gap[20px]">
        {users.map((user) => {
          return <div key={user.id}>{user.name}</div>;
        })}
      </div>
    </main>
  );
}
