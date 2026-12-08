import preview from "../../../../../../.storybook/preview";

import { Button, Input } from "../..";
import { Stack } from "..";

const meta = preview.meta({
  title: "Windows95/Stack",
  component: Stack,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    align: "stretch",
    direction: "column",
    gap: "md",
    justify: "start",
    wrap: false,
  },
  argTypes: {
    align: {
      control: "select",
      options: ["stretch", "start", "center", "end", "baseline"],
    },
    direction: {
      control: "radio",
      options: ["column", "row"],
    },
    gap: {
      control: "select",
      options: ["none", "xs", "sm", "md", "lg"],
    },
    justify: {
      control: "select",
      options: ["start", "center", "end", "between", "around", "evenly"],
    },
    mobileDirection: {
      control: "select",
      options: [undefined, "column", "row"],
    },
    wrap: { control: "boolean" },
  },
});

export const Default = meta.story({
  render: (args) => (
    <Stack {...args}>
      <Input placeholder="Email" />
      <Input placeholder="Password" type="password" />
      <Button>Sign in</Button>
    </Stack>
  ),
});

export const ResponsiveActions = meta.story({
  render: () => (
    <Stack direction="row" gap="sm" mobileDirection="column">
      <Button>Save</Button>
      <Button>Cancel</Button>
    </Stack>
  ),
});

export const Alignment = meta.story({
  render: () => (
    <Stack align="center" direction="row" gap="md" justify="between">
      <Button size="compact">Back</Button>
      <Button>Continue</Button>
    </Stack>
  ),
});
