import { cloneElement, forwardRef, useId } from "react";
import type { HTMLAttributes, ReactElement, ReactNode } from "react";

import {
  StyledFormField,
  StyledFormFieldError,
  StyledFormFieldErrorIcon,
  StyledFormFieldHint,
  StyledFormFieldLabel,
  StyledFormFieldRequired,
} from "./styled";

type FormFieldControlProps = {
  id?: string;
  required?: boolean;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "false" | "grammar" | "spelling" | "true";
  "aria-required"?: boolean | "false" | "true";
};

export type FormFieldProps = Omit<HTMLAttributes<HTMLDivElement>, "children" | "style"> & {
  children: ReactElement<FormFieldControlProps>;
  error?: ReactNode;
  hint?: ReactNode;
  label?: ReactNode;
  required?: boolean;
  controlId?: string;
};

export const FormField = forwardRef<HTMLDivElement, FormFieldProps>(function FormField(
  { children, controlId, error, hint, label, required = false, ...props },
  ref,
) {
  const generatedId = useId();
  const baseId = controlId ?? children.props.id ?? `windows95-form-field-${generatedId}`;
  const hintId = `${baseId}-hint`;
  const errorId = `${baseId}-error`;
  const hasHint = hint !== undefined && hint !== null && hint !== false && hint !== "";
  const hasLabel = label !== undefined && label !== null && label !== false && label !== "";
  const hasError = error !== undefined && error !== null && error !== false;
  const describedBy = [
    children.props["aria-describedby"],
    hasHint ? hintId : undefined,
    hasError ? errorId : undefined,
  ]
    .filter(Boolean)
    .join(" ");
  const control = cloneElement(children, {
    id: baseId,
    required: required || children.props.required,
    "aria-describedby": describedBy || undefined,
    "aria-invalid": hasError ? true : children.props["aria-invalid"],
    "aria-required": required || children.props["aria-required"] || undefined,
  });

  return (
    <StyledFormField {...props} data-invalid={hasError || undefined} ref={ref}>
      {hasLabel ? (
        <StyledFormFieldLabel htmlFor={baseId}>
          {label}
          {required ? (
            <StyledFormFieldRequired aria-hidden="true"> *</StyledFormFieldRequired>
          ) : null}
        </StyledFormFieldLabel>
      ) : null}
      {control}
      {hasHint ? <StyledFormFieldHint id={hintId}>{hint}</StyledFormFieldHint> : null}
      {hasError ? (
        <StyledFormFieldError id={errorId} role="alert">
          <StyledFormFieldErrorIcon aria-hidden="true">!</StyledFormFieldErrorIcon>
          <span>{error}</span>
        </StyledFormFieldError>
      ) : null}
    </StyledFormField>
  );
});
