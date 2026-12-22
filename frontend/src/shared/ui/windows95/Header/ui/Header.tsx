import { forwardRef } from "react";
import type { HTMLAttributes, MouseEventHandler, ReactNode } from "react";

import { CloseButton } from "../../CloseButton";
import { StyledHeader, StyledHeaderControls, StyledHeaderTitle } from "./styled";

export type HeaderProps = Omit<HTMLAttributes<HTMLDivElement>, "style" | "title"> & {
  onClose?: MouseEventHandler<HTMLButtonElement>;
  title: ReactNode;
};

export const Header = forwardRef<HTMLDivElement, HeaderProps>(function Header(
  { onClose, title, ...props },
  ref,
) {
  return (
    <StyledHeader {...props} ref={ref}>
      <StyledHeaderTitle aria-level={2} role="heading">
        {title}
      </StyledHeaderTitle>
      {onClose ? (
        <StyledHeaderControls>
          <CloseButton onClick={onClose} />
        </StyledHeaderControls>
      ) : null}
    </StyledHeader>
  );
});
