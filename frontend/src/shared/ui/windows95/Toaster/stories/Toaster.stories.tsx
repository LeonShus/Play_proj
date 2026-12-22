import preview from "../../../../../../.storybook/preview";

import { Button, Stack } from "../..";
import { Toaster, useToast } from "..";

function ToastStoryControls() {
  const toast = useToast();

  return (
    <Stack align="stretch" gap="sm">
      <Button onClick={() => toast.success("Настройки сохранены", { title: "Готово" })}>
        Success toast
      </Button>
      <Button onClick={() => toast.error("Не удалось выполнить действие", { title: "Ошибка" })}>
        Error toast
      </Button>
      <Button onClick={() => toast.warning("Проверьте введённые данные", { title: "Внимание" })}>
        Warning toast
      </Button>
      <Button
        onClick={() => toast.info("Данные обновляются…", { duration: 0, title: "Информация" })}
      >
        Persistent toast
      </Button>
    </Stack>
  );
}

const meta = preview.meta({
  title: "Windows95/Toaster",
  component: Toaster,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    position: "bottom-right",
  },
  argTypes: {
    position: {
      control: "select",
      options: [
        "top-left",
        "top-center",
        "top-right",
        "bottom-left",
        "bottom-center",
        "bottom-right",
      ],
    },
  },
});

export const Default = meta.story({
  render: (args) => (
    <Toaster {...args}>
      <ToastStoryControls />
    </Toaster>
  ),
});
