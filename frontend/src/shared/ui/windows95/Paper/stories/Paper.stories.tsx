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
    style: { padding: "16px" },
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
    <div style={{ display: "grid", gap: "12px", minWidth: "240px" }}>
      <Paper style={{ padding: "16px" }}>Raised</Paper>
      <Paper style={{ padding: "16px" }} variant="sunken">
        Sunken
      </Paper>
      <Paper style={{ padding: "16px" }} variant="flat">
        Flat
      </Paper>
    </div>
  ),
});
