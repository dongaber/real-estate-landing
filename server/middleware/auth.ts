import { eq } from 'drizzle-orm';
import { users } from '~~/server/db/schema';

// Маршруты API, доступные без входа. Остальное под /api требует сессии администратора.
// Публичные GET объектов и постов отдают только опубликованные записи (см. обработчики).
const publicRoutes: [method: string, pattern: RegExp][] = [
  ['*', /^\/api\/_auth\//], // служебные маршруты nuxt-auth-utils
  ['POST', /^\/api\/auth\/(login|logout)$/],
  ['GET', /^\/api\/auth\/me$/],
  ['GET', /^\/api\/(projects|posts)(\/[^/]+)?$/],
  ['POST', /^\/api\/leads$/],
];

export default defineEventHandler(async (event) => {
  if (!event.path.startsWith('/api/')) return;

  const session = await getUserSession(event);

  if (session.user) {
    // Пользователя могли удалить, пока cookie ещё действует
    const user = useDb()
      .select({ id: users.id, login: users.login })
      .from(users)
      .where(eq(users.id, session.user.id))
      .get();

    if (user) {
      event.context.user = user;
    } else {
      await clearUserSession(event);
    }
  }

  if (event.context.user) return;

  const path = event.path.split('?')[0]!;
  const isPublic = publicRoutes.some(
    ([method, pattern]) => (method === '*' || method === event.method) && pattern.test(path),
  );

  if (!isPublic) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' });
  }
});
