// Заглушка: вход в админку
export default defineEventHandler(async (event) => {
  const body = await readBody<{ login?: string; password?: string }>(event);

  return { user: { login: body?.login ?? null } };
});
