import preview from "../../../../../../.storybook/preview";

import { Spinner } from "..";
import { Stack } from "../..";

const meta = preview.meta({
  title: "Windows95/Spinner",
  component: Spinner,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    label: "Loading...",
    labelPosition: "inline",
    size: "md",
  },
  argTypes: {
    labelPosition: {
      control: "radio",
      options: ["inline", "below"],
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
    },
  },
});

export const Default = meta.story({});

export const Sizes = meta.story({
  render: () => (
    <Stack gap="sm">
      <Spinner label="Small" size="sm" />
      <Spinner label="Medium" size="md" />
      <Spinner label="Large" size="lg" />
    </Stack>
  ),
});

export const LabelBelow = meta.story({
  render: () => <Spinner label="Loading system services..." labelPosition="below" size="lg" />,
});

export const WithoutLabel = meta.story({
  render: () => <Spinner aria-label="Loading profile" size="md" />,
});
