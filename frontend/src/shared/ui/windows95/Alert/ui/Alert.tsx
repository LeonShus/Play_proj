import { forwardRef } from "react";
import type { HTMLAttributes, MouseEventHandler, ReactNode } from "react";

import { CloseButton } from "../../CloseButton";
import {
  StyledAlert,
  StyledAlertClose,
  StyledAlertContent,
  StyledAlertIcon,
  StyledAlertMessage,
  StyledAlertTitle,
} from "./styled";

export type AlertVariant = "info" | "success" | "warning" | "error";

export type AlertProps = Omit<HTMLAttributes<HTMLDivElement>, "children" | "style" | "title"> & {
  children: ReactNode;
  closeLabel?: string;
  icon?: ReactNode;
  onClose?: MouseEventHandler<HTMLButtonElement>;
  title?: ReactNode;
  variant?: AlertVariant;
};

const defaultIcons: Record<AlertVariant, string> = {
  info: "i",
  success: "✓",
  warning: "!",
  error: "×",
};

export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  {
    children,
    closeLabel = "Close alert",
    icon,
    onClose,
    role = "alert",
    title,
    variant = "info",
    ...props
  },
  ref,
) {
  return (
    <StyledAlert {...props} ref={ref} role={role} variant={variant}>
      <StyledAlertIcon aria-hidden="true" variant={variant}>
        {icon ?? defaultIcons[variant]}
      </StyledAlertIcon>
      <StyledAlertContent>
        {title !== undefined ? <StyledAlertTitle>{title}</StyledAlertTitle> : null}
        <StyledAlertMessage>{children}</StyledAlertMessage>
      </StyledAlertContent>
      {onClose ? (
        <StyledAlertClose>
          <CloseButton aria-label={closeLabel} onClick={onClose} />
        </StyledAlertClose>
      ) : null}
    </StyledAlert>
  );
});
