import type { ReactNode } from "react";

import { Header, Paper } from "@/shared/ui/windows95";

import { StyledLoginBody, StyledLoginPage, StyledLoginWindow } from "../../login/ui/styled";

export function AuthPageShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <StyledLoginPage>
      <StyledLoginWindow>
        <Paper padding="none">
          <Header title={title} />
          <StyledLoginBody>{children}</StyledLoginBody>
        </Paper>
      </StyledLoginWindow>
    </StyledLoginPage>
  );
}
