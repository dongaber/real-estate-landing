import { eq } from 'drizzle-orm';
import { projects } from '~~/server/db/schema';

export default defineEventHandler((event) => {
  const id = getIdParam(event);

  const row = assertFound(useDb().select().from(projects).where(eq(projects.id, id)).get());

  // Без входа доступны только опубликованные
  if (!event.context.user && row.status !== 'published') {
    throw createError({ statusCode: 404, statusMessage: 'Not Found' });
  }

  return row;
});
