import preview from "../../../../../../.storybook/preview";

import { Alert } from "..";
import { Paper, Stack } from "../..";

const meta = preview.meta({
  title: "Windows95/Alert",
  component: Alert,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    children: "The system is ready to continue.",
    title: "Information",
    variant: "info",
  },
  argTypes: {
    variant: {
      control: "radio",
      options: ["info", "success", "warning", "error"],
    },
    onClose: { action: "closed" },
  },
});

export const Default = meta.story({});

export const AllVariants = meta.story({
  render: () => (
    <Stack gap="sm">
      <Alert title="Information" variant="info">
        The backup is scheduled for tonight.
      </Alert>
      <Alert title="Completed" variant="success">
        The settings were saved successfully.
      </Alert>
      <Alert title="Warning" variant="warning">
        This action may affect existing files.
      </Alert>
      <Alert title="Error" variant="error">
        The requested file could not be opened.
      </Alert>
    </Stack>
  ),
});

export const Dismissible = meta.story({
  render: () => (
    <Alert onClose={() => undefined} title="Update available" variant="info">
      A new version is ready to install.
    </Alert>
  ),
});

export const LongMessage = meta.story({
  render: () => (
    <Alert title="Connection problem" variant="error">
      The server did not respond in time. Check your connection and try again later.
    </Alert>
  ),
});

export const InPaper = meta.story({
  render: () => (
    <Paper>
      <Alert title="Read-only mode" variant="warning">
        Changes cannot be saved while the application is offline.
      </Alert>
    </Paper>
  ),
});
