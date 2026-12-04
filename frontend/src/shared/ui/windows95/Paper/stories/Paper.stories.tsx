import preview from "../../../../../../.storybook/preview";

import { Paper } from "..";

const meta = preview.meta({
  title: "Windows95/Paper",
  component: Paper,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    children: "Windows 95 surface",
    padding: "lg",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["raised", "sunken", "flat"],
    },
  },
});

export const Raised = meta.story({});

export const Sunken = meta.story({
  args: {
    variant: "sunken",
  },
});

export const Flat = meta.story({
  args: {
    variant: "flat",
  },
});

export const AllVariants = meta.story({
  render: () => (
    <div>
      <Paper padding="lg">Raised</Paper>
      <Paper padding="lg" variant="sunken">
        Sunken
      </Paper>
      <Paper padding="lg" variant="flat">
        Flat
      </Paper>
    </div>
  ),
});
