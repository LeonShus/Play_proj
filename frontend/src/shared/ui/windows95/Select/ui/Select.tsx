import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import type { FocusEvent, FormEvent, KeyboardEvent } from "react";

import { Dropdown } from "./Dropdown";
import {
  StyledSelectHiddenInput,
  StyledSelectRoot,
  StyledSelectTrigger,
  StyledSelectValue,
} from "./styled";
import type { SelectOption, SelectProps, SelectValue } from "./types";

function isSameValue(firstValue: SelectValue | undefined, secondValue: SelectValue | undefined) {
  return firstValue === secondValue;
}

function findEnabledOptionIndex(
  options: readonly SelectOption[],
  startIndex: number,
  step: 1 | -1,
) {
  let index = startIndex;

  while (index >= 0 && index < options.length) {
    if (!options[index]?.disabled) {
      return index;
    }
    index += step;
  }

  return null;
}

function findInitialOptionIndex(options: readonly SelectOption[], value: SelectValue | undefined) {
  const selectedIndex = options.findIndex((option) => isSameValue(option.value, value));

  if (selectedIndex >= 0 && !options[selectedIndex]?.disabled) {
    return selectedIndex;
  }

  return findEnabledOptionIndex(options, 0, 1);
}

function handleHiddenInputChange() {}

export const Select = forwardRef<HTMLButtonElement, SelectProps>(function Select(
  {
    "aria-describedby": ariaDescribedBy,
    "aria-invalid": ariaInvalid,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-required": ariaRequired,
    className,
    defaultOpen = false,
    defaultValue,
    disabled = false,
    emptyText = "No options",
    id,
    invalid = false,
    name,
    onBlur,
    onChange,
    onOpenChange,
    open,
    options,
    placeholder = "Select...",
    required = false,
    value,
    width = "full",
    ...props
  },
  ref,
) {
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [uncontrolledValue, setUncontrolledValue] = useState<SelectValue | undefined>(defaultValue);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const [activeIndex, setActiveIndex] = useState<number | null>(() =>
    findInitialOptionIndex(options, value ?? defaultValue),
  );
  const listboxId = `windows95-select-${useId()}`;
  const selectedValue = value ?? uncontrolledValue;
  const isOpen = open ?? uncontrolledOpen;
  const selectedOption = useMemo(
    () => options.find((option) => isSameValue(option.value, selectedValue)),
    [options, selectedValue],
  );

  useImperativeHandle(ref, () => triggerRef.current as HTMLButtonElement, []);

  const setOpenState = useCallback(
    (nextOpen: boolean) => {
      if (open === undefined) {
        setUncontrolledOpen(nextOpen);
      }
      onOpenChange?.(nextOpen);
    },
    [onOpenChange, open],
  );

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpenState(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen, setOpenState]);

  const openDropdown = () => {
    if (disabled) {
      return;
    }

    setActiveIndex(findInitialOptionIndex(options, selectedValue));
    setOpenState(true);
  };

  const selectOption = (option: SelectOption) => {
    if (disabled || option.disabled) {
      return;
    }

    if (value === undefined) {
      setUncontrolledValue(option.value);
    }
    onChange?.(option.value, option);
    setActiveIndex(
      options.findIndex((currentOption) => isSameValue(currentOption.value, option.value)),
    );
    setOpenState(false);
    triggerRef.current?.focus();
  };

  const handleHiddenInputInvalid = (event: FormEvent<HTMLInputElement>) => {
    event.preventDefault();
    triggerRef.current?.focus();
  };

  const moveActiveIndex = (step: 1 | -1) => {
    if (options.length === 0) {
      return;
    }

    const startIndex =
      activeIndex === null ? (step === 1 ? -1 : options.length) : activeIndex + step;
    const nextIndex = findEnabledOptionIndex(options, startIndex, step);
    if (nextIndex !== null) {
      setActiveIndex(nextIndex);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) {
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        openDropdown();
        return;
      }
      moveActiveIndex(event.key === "ArrowDown" ? 1 : -1);
      return;
    }

    if (event.key === "Home" || event.key === "End") {
      if (!isOpen) {
        return;
      }
      event.preventDefault();
      const startIndex = event.key === "Home" ? 0 : options.length - 1;
      const step = event.key === "Home" ? 1 : -1;
      setActiveIndex(findEnabledOptionIndex(options, startIndex, step));
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!isOpen) {
        openDropdown();
      } else if (activeIndex !== null && options[activeIndex]) {
        selectOption(options[activeIndex]);
      }
      return;
    }

    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      setOpenState(false);
    }
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    onBlur?.(event);
    if (!rootRef.current?.contains(event.relatedTarget as Node | null)) {
      setOpenState(false);
    }
  };

  return (
    <StyledSelectRoot
      {...props}
      className={className}
      onBlur={handleBlur}
      ref={rootRef}
      width={width}
    >
      <StyledSelectTrigger
        aria-activedescendant={
          isOpen && activeIndex !== null ? `${listboxId}-option-${activeIndex}` : undefined
        }
        aria-controls={isOpen ? listboxId : undefined}
        aria-describedby={ariaDescribedBy}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-invalid={ariaInvalid ?? invalid}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-required={ariaRequired ?? (required || undefined)}
        disabled={disabled}
        id={id}
        onClick={() => (isOpen ? setOpenState(false) : openDropdown())}
        onKeyDown={handleKeyDown}
        ref={triggerRef}
        type="button"
        invalid={invalid}
      >
        <StyledSelectValue>{selectedOption?.label ?? placeholder}</StyledSelectValue>
      </StyledSelectTrigger>
      {isOpen ? (
        <Dropdown
          activeIndex={activeIndex}
          emptyText={emptyText}
          listboxId={listboxId}
          onOptionClick={selectOption}
          options={options}
          selectedValue={selectedValue}
        />
      ) : null}
      {name || required ? (
        <StyledSelectHiddenInput
          aria-hidden="true"
          name={name}
          onChange={handleHiddenInputChange}
          onInvalid={handleHiddenInputInvalid}
          required={required}
          tabIndex={-1}
          type="text"
          value={selectedValue ?? ""}
        />
      ) : null}
    </StyledSelectRoot>
  );
});
