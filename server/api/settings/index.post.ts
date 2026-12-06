// Заглушка: настройки, создание
export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event);

  setResponseStatus(event, 201);
  return body;
});
