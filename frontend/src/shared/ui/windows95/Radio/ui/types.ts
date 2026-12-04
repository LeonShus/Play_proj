import type { ChangeEvent, HTMLAttributes, InputHTMLAttributes, ReactNode } from "react";

import type { StyledRadioGroupProps } from "./styled";

export type RadioValue = string | number;
export type RadioChangeEvent = ChangeEvent<HTMLInputElement>;

export type RadioProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "children" | "name" | "onChange" | "style" | "type" | "value"
> & {
  children?: ReactNode;
  onChange?: (event: RadioChangeEvent) => void;
  value?: RadioValue;
};

export type RadioGroupProps = Omit<HTMLAttributes<HTMLDivElement>, "style"> &
  StyledRadioGroupProps & {
    children?: ReactNode;
    defaultValue?: RadioValue;
    disabled?: boolean;
    name?: string;
    onChange?: (event: RadioChangeEvent) => void;
    value?: RadioValue;
  };

export type RadioGroupContextValue = {
  disabled?: boolean;
  name?: string;
  onChange: (event: RadioChangeEvent, value: RadioValue) => void;
  value?: RadioValue;
};
