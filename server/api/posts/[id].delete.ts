import { eq } from 'drizzle-orm';
import { posts } from '~~/server/db/schema';

export default defineEventHandler((event) => {
  const id = getIdParam(event);

  assertFound(useDb().delete(posts).where(eq(posts.id, id)).returning({ id: posts.id }).get());

  setResponseStatus(event, 204);
  return null;
});
