import preview from "../../../../../../.storybook/preview";

import { TextArea } from "..";

const meta = preview.meta({
  title: "Windows95/TextArea",
  component: TextArea,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    height: "md",
    placeholder: "Введите текст",
    width: "md",
  },
  argTypes: {
    height: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    invalid: { control: "boolean" },
    readOnly: { control: "boolean" },
    resize: {
      control: "select",
      options: ["none", "vertical"],
    },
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
    defaultValue: "Focused text area",
  },
});

export const Disabled = meta.story({
  args: {
    defaultValue: "Disabled text area",
    disabled: true,
  },
});

export const ReadOnly = meta.story({
  args: {
    defaultValue: "Read-only text area",
    readOnly: true,
  },
});

export const Invalid = meta.story({
  args: {
    defaultValue: "Invalid text area",
    invalid: true,
  },
});

export const AllStates = meta.story({
  render: (args) => (
    <div>
      <TextArea {...args} placeholder="Normal" />
      <br />
      <TextArea {...args} autoFocus defaultValue="Focused" />
      <br />
      <TextArea {...args} defaultValue="Disabled" disabled />
      <br />
      <TextArea {...args} defaultValue="Read-only" readOnly />
      <br />
      <TextArea {...args} defaultValue="Invalid" invalid />
    </div>
  ),
});
