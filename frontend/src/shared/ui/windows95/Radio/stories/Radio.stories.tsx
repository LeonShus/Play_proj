import preview from "../../../../../../.storybook/preview";

import { Radio } from "..";

const meta = preview.meta({
  title: "Windows95/Radio",
  component: Radio,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
});

export const Group = meta.story({
  render: () => (
    <Radio.Group defaultValue="apple" name="fruit">
      <Radio value="apple">Apple</Radio>
      <Radio value="pear">Pear</Radio>
      <Radio value="orange">Orange</Radio>
    </Radio.Group>
  ),
});

export const VerticalGroup = meta.story({
  render: () => (
    <Radio.Group defaultValue={"small"} name="size" orientation="vertical">
      <Radio value="small">Small</Radio>
      <Radio value="medium">Medium</Radio>
      <Radio value="large">Large</Radio>
    </Radio.Group>
  ),
});

export const Disabled = meta.story({
  render: () => (
    <Radio.Group defaultValue="disabled" disabled name="disabled">
      <Radio value="disabled">Disabled group</Radio>
      <Radio value="another">Another option</Radio>
    </Radio.Group>
  ),
});

export const ItemDisabled = meta.story({
  render: () => (
    <Radio.Group defaultValue="available" name="item-disabled">
      <Radio value="available">Available</Radio>
      <Radio disabled value="disabled">
        Disabled option
      </Radio>
    </Radio.Group>
  ),
});
