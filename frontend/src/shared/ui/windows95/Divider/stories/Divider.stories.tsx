import preview from "../../../../../../.storybook/preview";

import { Button, Paper, Stack } from "../..";
import { Divider } from "..";

const meta = preview.meta({
  title: "Windows95/Divider",
  component: Divider,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    orientation: "horizontal",
    size: "thin",
    spacing: "md",
    variant: "sunken",
  },
  argTypes: {
    orientation: {
      control: "radio",
      options: ["horizontal", "vertical"],
    },
    size: {
      control: "radio",
      options: ["thin", "thick"],
    },
    spacing: {
      control: "select",
      options: ["none", "xs", "sm", "md", "lg"],
    },
    variant: {
      control: "radio",
      options: ["sunken", "raised"],
    },
  },
});

export const Default = meta.story({});

export const Variants = meta.story({
  render: () => (
    <Stack gap="sm">
      <Divider variant="sunken" />
      <Divider variant="raised" />
      <Divider size="thick" />
    </Stack>
  ),
});

export const Vertical = meta.story({
  render: () => (
    <Stack align="stretch" direction="row" gap="sm">
      <Button>Left action</Button>
      <Divider orientation="vertical" spacing="none" />
      <Button>Right action</Button>
    </Stack>
  ),
});

export const InPaper = meta.story({
  render: () => (
    <Paper>
      <Stack gap="sm">
        <strong>General settings</strong>
        <Divider />
        <span>Separate related groups with a classic Win95 bevel.</span>
      </Stack>
    </Paper>
  ),
});
