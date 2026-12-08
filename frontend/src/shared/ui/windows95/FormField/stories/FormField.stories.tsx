import preview from "../../../../../../.storybook/preview";

import { FormField } from "..";
import { Input, Select, Stack, TextArea } from "../..";

const meta = preview.meta({
  title: "Windows95/FormField",
  component: FormField,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
});

export const Default = meta.story({
  render: () => (
    <FormField hint="Используйте рабочий адрес электронной почты" label="Email" required>
      <Input placeholder="name@example.com" />
    </FormField>
  ),
});

export const Error = meta.story({
  render: () => (
    <FormField error="Введите корректный адрес электронной почты" label="Email" required>
      <Input defaultValue="invalid-address" />
    </FormField>
  ),
});

export const TextAreaField = meta.story({
  render: () => (
    <FormField hint="До 500 символов" label="Описание">
      <TextArea placeholder="Расскажите о задаче" rows={4} />
    </FormField>
  ),
});

export const SelectField = meta.story({
  render: () => (
    <FormField error="Выберите операционную систему" label="Система" required>
      <Select
        options={[
          { label: "Windows 95", value: "win95" },
          { label: "Windows 98", value: "win98" },
          { label: "Windows NT", value: "winnt" },
        ]}
        placeholder="Выберите систему"
      />
    </FormField>
  ),
});

export const FormExample = meta.story({
  render: () => (
    <Stack gap="md">
      <FormField hint="Ваше имя будет видно в профиле" label="Имя">
        <Input placeholder="Введите имя" />
      </FormField>
      <FormField error="Поле обязательно для заполнения" label="Пароль" required>
        <Input type="password" />
      </FormField>
    </Stack>
  ),
});
