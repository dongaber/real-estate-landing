// Заглушка: настройки, получение по key
export default defineEventHandler((event) => {
  const key = getRouterParam(event, 'key');

  return { key };
});
