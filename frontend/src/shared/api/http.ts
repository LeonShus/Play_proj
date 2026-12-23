import { env } from "@/shared/lib/env";

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function customFetch<T>(url: string, options?: RequestInit): Promise<T> {
  // Общий клиент добавляет JSON-заголовок и передаёт cookie-сессию браузера.
  const headers = new Headers(options?.headers);
  headers.set("Accept", "application/json");

  const response = await fetch(new URL(url, env.VITE_API_URL), {
    ...options,
    credentials: "include",
    headers,
  });

  // 204 не содержит тела, остальные ответы преобразуем в JSON для Orval.
  const data = response.status === 204 ? undefined : await response.json();

  // Все ошибки API проходят через единый контракт исключения.
  if (!response.ok) {
    throw new ApiError(data?.error?.message ?? `API request failed with status ${response.status}`, response.status);
  }

  return {
    status: response.status,
    data,
    headers: response.headers,
  } as T;
}
