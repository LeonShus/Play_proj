import preview from "../../../../../../.storybook/preview";

import { Checkbox } from "..";

const meta = preview.meta({
  title: "Windows95/Checkbox",
  component: Checkbox,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
});

export const Group = meta.story({
  render: () => (
    <Checkbox.Group defaultValue={["email"]} name="notifications">
      <Checkbox value="email">Email</Checkbox>
      <Checkbox value="sms">SMS</Checkbox>
      <Checkbox value="push">Push notifications</Checkbox>
    </Checkbox.Group>
  ),
});

export const VerticalGroup = meta.story({
  render: () => (
    <Checkbox.Group defaultValue={["small", "medium"]} name="sizes" orientation="vertical">
      <Checkbox value="small">Small</Checkbox>
      <Checkbox value="medium">Medium</Checkbox>
      <Checkbox value="large">Large</Checkbox>
    </Checkbox.Group>
  ),
});

export const Standalone = meta.story({
  render: () => <Checkbox defaultChecked>Remember me</Checkbox>,
});

export const Disabled = meta.story({
  render: () => (
    <Checkbox.Group defaultValue={["selected"]} disabled name="disabled">
      <Checkbox value="selected">Selected and disabled</Checkbox>
      <Checkbox value="empty">Disabled option</Checkbox>
    </Checkbox.Group>
  ),
});

export const ItemDisabled = meta.story({
  render: () => (
    <Checkbox.Group defaultValue={["available"]} name="item-disabled">
      <Checkbox value="available">Available</Checkbox>
      <Checkbox disabled value="disabled">
        Disabled option
      </Checkbox>
    </Checkbox.Group>
  ),
});
