import { AppError } from "../middleware/error-handler.js";

export function parseBirthDay(value: string | null | undefined): Date | null {
  // Пустое значение означает, что дата рождения не указана.
  if (value == null) {
    return null;
  }

  // Храним дату без времени, чтобы часовой пояс не сдвигал день рождения.
  const parsed = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) {
    throw new AppError(400, "VALIDATION_ERROR", "birthDay must be a valid calendar date");
  }

  if (parsed > new Date()) {
    throw new AppError(400, "VALIDATION_ERROR", "birthDay cannot be in the future");
  }

  return parsed;
}

export function calculateAge(birthDay: Date | null, now = new Date()): number | null {
  // Возраст вычисляется на момент ответа и не дублируется в базе данных.
  if (!birthDay) {
    return null;
  }

  let age = now.getUTCFullYear() - birthDay.getUTCFullYear();
  const month = now.getUTCMonth() - birthDay.getUTCMonth();
  if (month < 0 || (month === 0 && now.getUTCDate() < birthDay.getUTCDate())) {
    age -= 1;
  }
  return age;
}
