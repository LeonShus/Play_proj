import preview from "../../../../../../.storybook/preview";

import { CloseButton } from "..";

const meta = preview.meta({
  title: "Windows95/CloseButton",
  component: CloseButton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
});

export const Default = meta.story({});

export const Focused = meta.story({
  args: {
    autoFocus: true,
  },
});

export const Disabled = meta.story({
  args: {
    disabled: true,
  },
});
