import preview from "../../../../../../.storybook/preview";

import { Header } from "..";

const meta = preview.meta({
  title: "Windows95/Header",
  component: Header,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    title: "My Windows 95 window",
  },
});

export const WithClose = meta.story({
  args: {
    onClose: () => undefined,
  },
});

export const WithoutClose = meta.story({});

export const LongTitle = meta.story({
  args: {
    onClose: () => undefined,
    title: "A very long Windows 95 window title that should be truncated",
  },
});
