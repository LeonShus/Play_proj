import preview from "../../../../../../.storybook/preview";

import { Select } from "..";

const options = [
  { label: "Windows 95", value: "win95" },
  { label: "Windows 98", value: "win98" },
  { label: "Windows NT", value: "winnt" },
  { label: "Windows 2000", value: "win2000" },
];

const manyOptions = Array.from({ length: 12 }, (_, index) => ({
  label: `Option ${index + 1}`,
  value: index + 1,
}));

const meta = preview.meta({
  title: "Windows95/Select",
  component: Select,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    options,
    placeholder: "Choose a version",
    width: "md",
  },
  argTypes: {
    disabled: { control: "boolean" },
    invalid: { control: "boolean" },
    open: { control: "boolean" },
  },
});

export const Default = meta.story({});

export const Selected = meta.story({
  args: {
    defaultValue: "win95",
  },
});

export const Open = meta.story({
  args: {
    defaultOpen: true,
    defaultValue: "win98",
  },
});

export const WithScroll = meta.story({
  args: {
    defaultOpen: true,
    options: manyOptions,
  },
});

export const Disabled = meta.story({
  args: {
    defaultValue: "win95",
    disabled: true,
  },
});

export const Invalid = meta.story({
  args: {
    invalid: true,
    placeholder: "Required value",
  },
});

export const DisabledOption = meta.story({
  args: {
    defaultOpen: true,
    options: [
      { label: "Available", value: "available" },
      { disabled: true, label: "Unavailable", value: "unavailable" },
      { label: "Another option", value: "another" },
    ],
  },
});
