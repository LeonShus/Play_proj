import preview from "../../../../../../.storybook/preview";

import { Input } from "..";

const meta = preview.meta({
  title: "Windows95/Input",
  component: Input,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    placeholder: "Введите значение",
    width: "full",
  },
  argTypes: {
    invalid: { control: "boolean" },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
    width: {
      control: "select",
      options: ["auto", "sm", "md", "lg", "full"],
    },
  },
});

export const Default = meta.story({});

export const Focused = meta.story({
  args: {
    autoFocus: true,
    defaultValue: "Focused input",
  },
});

export const Disabled = meta.story({
  args: {
    disabled: true,
    defaultValue: "Disabled input",
  },
});

export const ReadOnly = meta.story({
  args: {
    readOnly: true,
    defaultValue: "Read-only input",
  },
});

export const Invalid = meta.story({
  args: {
    invalid: true,
    defaultValue: "Invalid input",
  },
});

export const AllStates = meta.story({
  render: (args) => (
    <div>
      <Input {...args} placeholder="Normal" />
      <Input {...args} defaultValue="Focused" autoFocus />
      <Input {...args} defaultValue="Disabled" disabled />
      <Input {...args} defaultValue="Read-only" readOnly />
      <Input {...args} defaultValue="Invalid" invalid />
    </div>
  ),
});
