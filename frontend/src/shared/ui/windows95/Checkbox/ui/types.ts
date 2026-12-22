import type { ChangeEvent, HTMLAttributes, InputHTMLAttributes, ReactNode } from "react";

import type { StyledCheckboxGroupProps } from "./styled";

export type CheckboxValue = string | number;
export type CheckboxChangeEvent = ChangeEvent<HTMLInputElement>;

export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "children" | "name" | "onChange" | "style" | "type" | "value"
> & {
  children?: ReactNode;
  onChange?: (event: CheckboxChangeEvent) => void;
  value?: CheckboxValue;
};

export type CheckboxGroupProps = Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "style"> &
  StyledCheckboxGroupProps & {
    children?: ReactNode;
    defaultValue?: CheckboxValue[];
    disabled?: boolean;
    name?: string;
    onChange?: (values: string[]) => void;
    value?: CheckboxValue[];
  };

export type CheckboxGroupContextValue = {
  disabled?: boolean;
  name?: string;
  onChange: (value: string, checked: boolean) => void;
  value: string[];
};
