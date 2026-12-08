import preview from "../../../../../../.storybook/preview";

import { MemoryRouter } from "react-router-dom";

import { Stack } from "../..";
import { Link } from "..";

const meta = preview.meta({
  title: "Windows95/Link",
  component: Link,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={["/"]}>
        <Story />
      </MemoryRouter>
    ),
  ],
  tags: ["autodocs"],
  args: {
    children: "Open settings",
    to: "/settings",
    underline: "always",
  },
  argTypes: {
    disabled: { control: "boolean" },
    size: {
      control: "radio",
      options: ["default", "compact"],
    },
    underline: {
      control: "radio",
      options: ["always", "hover", "none"],
    },
  },
});

export const Default = meta.story({});

export const UnderlineVariants = meta.story({
  render: () => (
    <Stack direction="row" gap="sm" wrap>
      <Link to="/always" underline="always">
        Always underlined
      </Link>
      <Link to="/hover" underline="hover">
        Underline on hover
      </Link>
      <Link to="/none" underline="none">
        No underline
      </Link>
    </Stack>
  ),
});

export const Disabled = meta.story({
  args: {
    children: "Unavailable section",
    disabled: true,
  },
});

export const Compact = meta.story({
  args: {
    children: "Compact link",
    size: "compact",
  },
});

export const NavigationList = meta.story({
  render: () => (
    <Stack gap="xs">
      <Link to="/home">Home</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/help">Help and support</Link>
    </Stack>
  ),
});
