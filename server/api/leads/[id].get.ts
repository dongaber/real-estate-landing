// Заглушка: заявки, получение по id
export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id');

  return { id };
});
