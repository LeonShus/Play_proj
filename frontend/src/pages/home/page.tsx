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
    <main>
      HOME
      <div className="flex col gap[20px]">
        {users.map((user) => {
          return <div>{user.name}</div>;
        })}
      </div>
    </main>
  );
}
