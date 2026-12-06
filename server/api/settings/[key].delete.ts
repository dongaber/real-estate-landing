// Заглушка: настройки, удаление по key
export default defineEventHandler((event) => {
  setResponseStatus(event, 204);
  return null;
});
