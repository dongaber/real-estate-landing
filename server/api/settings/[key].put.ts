// Заглушка: настройки, обновление по key
export default defineEventHandler(async (event) => {
  const key = getRouterParam(event, 'key');
  const body = await readBody<Record<string, unknown>>(event);

  return { ...body, key };
});
