import preview from "../../../../../../.storybook/preview";

import { Button, Input, Stack } from "../..";
import { Tabs } from "..";

const meta = preview.meta({
  title: "Windows95/Tabs",
  component: Tabs,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: "radio",
      options: ["horizontal", "vertical"],
    },
  },
});

export const Default = meta.story({
  render: () => (
    <Tabs defaultValue="general">
      <Tabs.List aria-label="Settings sections">
        <Tabs.Tab value="general">General</Tabs.Tab>
        <Tabs.Tab value="display">Display</Tabs.Tab>
        <Tabs.Tab value="advanced">Advanced</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="general">
        <Stack gap="sm">
          <strong>General settings</strong>
          <Input placeholder="Computer name" />
          <Button>Apply</Button>
        </Stack>
      </Tabs.Panel>
      <Tabs.Panel value="display">Choose the display settings for this computer.</Tabs.Panel>
      <Tabs.Panel value="advanced">Advanced system settings are available here.</Tabs.Panel>
    </Tabs>
  ),
});

export const DisabledTab = meta.story({
  render: () => (
    <Tabs defaultValue="available">
      <Tabs.List aria-label="Available options">
        <Tabs.Tab value="available">Available</Tabs.Tab>
        <Tabs.Tab disabled value="disabled">
          Disabled
        </Tabs.Tab>
        <Tabs.Tab value="another">Another</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="available">The available section is selected.</Tabs.Panel>
      <Tabs.Panel value="disabled">This section cannot be selected.</Tabs.Panel>
      <Tabs.Panel value="another">Another section.</Tabs.Panel>
    </Tabs>
  ),
});

export const Vertical = meta.story({
  render: () => (
    <Tabs defaultValue="general" orientation="vertical">
      <Tabs.List aria-label="Vertical settings sections">
        <Tabs.Tab value="general">General</Tabs.Tab>
        <Tabs.Tab value="network">Network</Tabs.Tab>
        <Tabs.Tab value="security">Security</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="general">General settings.</Tabs.Panel>
      <Tabs.Panel value="network">Network settings.</Tabs.Panel>
      <Tabs.Panel value="security">Security settings.</Tabs.Panel>
    </Tabs>
  ),
});

export const LongLabels = meta.story({
  render: () => (
    <Tabs defaultValue="system">
      <Tabs.List aria-label="System settings">
        <Tabs.Tab value="system">System configuration</Tabs.Tab>
        <Tabs.Tab value="hardware">Hardware and peripherals</Tabs.Tab>
        <Tabs.Tab value="troubleshooting">Troubleshooting tools</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="system">System configuration.</Tabs.Panel>
      <Tabs.Panel value="hardware">Hardware and peripherals.</Tabs.Panel>
      <Tabs.Panel value="troubleshooting">Troubleshooting tools.</Tabs.Panel>
    </Tabs>
  ),
});
