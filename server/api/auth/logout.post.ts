// Заглушка: выход из админки
export default defineEventHandler((event) => {
  setResponseStatus(event, 204);
  return null;
});
