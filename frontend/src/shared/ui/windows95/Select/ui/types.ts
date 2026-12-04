import type { HTMLAttributes, ReactNode } from "react";

import type { StyledSelectProps } from "./styled";

export type SelectValue = string | number;

export type SelectOption = {
  disabled?: boolean;
  label: ReactNode;
  value: SelectValue;
};

export type SelectChangeHandler = (value: SelectValue, option: SelectOption) => void;

export type SelectProps = Omit<HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "style"> &
  StyledSelectProps & {
    defaultOpen?: boolean;
    defaultValue?: SelectValue;
    disabled?: boolean;
    emptyText?: ReactNode;
    invalid?: boolean;
    name?: string;
    onChange?: SelectChangeHandler;
    onOpenChange?: (open: boolean) => void;
    open?: boolean;
    options: readonly SelectOption[];
    placeholder?: ReactNode;
    required?: boolean;
    value?: SelectValue;
  };
