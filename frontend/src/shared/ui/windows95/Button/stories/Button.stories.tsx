import preview from "../../../../../../.storybook/preview";
import { fn } from "storybook/test";

import { Button } from "..";

const meta = preview.meta({
  title: "Windows95/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    children: "OK",
    onClick: fn(),
  },
  argTypes: {
    pressed: { control: "boolean" },
    disabled: { control: "boolean" },
    size: {
      control: "select",
      options: ["default", "compact"],
    },
  },
});

export const Default = meta.story({});

export const Pressed = meta.story({
  args: {
    pressed: true,
  },
});

export const Disabled = meta.story({
  args: {
    disabled: true,
  },
});

export const AllStates = meta.story({
  render: (args) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
      <Button {...args} pressed={false} disabled={false}>
        Normal
      </Button>
      <Button {...args} pressed={true} disabled={false}>
        Pressed
      </Button>
      <Button {...args} disabled>
        Disabled
      </Button>
      <Button {...args} size="compact">
        Compact
      </Button>
    </div>
  ),
});
