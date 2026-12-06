// Заглушка: проекты, удаление по id
export default defineEventHandler((event) => {
  setResponseStatus(event, 204);
  return null;
});
