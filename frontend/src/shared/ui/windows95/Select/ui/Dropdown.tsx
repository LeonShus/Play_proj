import type { KeyboardEvent, MouseEvent, ReactNode } from "react";

import { StyledSelectDropdown, StyledSelectEmpty, StyledSelectOption } from "./styled";
import type { SelectOption, SelectValue } from "./types";

type DropdownProps = {
  activeIndex: number | null;
  emptyText: ReactNode;
  listboxId: string;
  onOptionClick: (option: SelectOption) => void;
  options: readonly SelectOption[];
  selectedValue?: SelectValue;
};

export function Dropdown({
  activeIndex,
  emptyText,
  listboxId,
  onOptionClick,
  options,
  selectedValue,
}: DropdownProps) {
  const handleOptionMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleOptionKeyDown = (event: KeyboardEvent<HTMLDivElement>, option: SelectOption) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOptionClick(option);
    }
  };

  return (
    <StyledSelectDropdown id={listboxId} role="listbox">
      {options.length === 0 ? (
        <StyledSelectEmpty>{emptyText}</StyledSelectEmpty>
      ) : (
        options.map((option, index) => (
          <StyledSelectOption
            active={index === activeIndex}
            aria-disabled={option.disabled || undefined}
            aria-selected={option.value === selectedValue}
            id={`${listboxId}-option-${index}`}
            key={`${String(option.value)}-${index}`}
            onClick={() => onOptionClick(option)}
            onKeyDown={(event) => handleOptionKeyDown(event, option)}
            onMouseDown={handleOptionMouseDown}
            role="option"
            tabIndex={-1}
            disabled={option.disabled}
          >
            {option.label}
          </StyledSelectOption>
        ))
      )}
    </StyledSelectDropdown>
  );
}
