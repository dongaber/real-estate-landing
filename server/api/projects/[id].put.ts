// Заглушка: проекты, обновление по id
export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id');
  const body = await readBody<Record<string, unknown>>(event);

  return { ...body, id };
});
