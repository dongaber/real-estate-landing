import { eq } from 'drizzle-orm';
import { posts } from '~~/server/db/schema';

export default defineEventHandler((event) => {
  const id = getIdParam(event);

  return assertFound(useDb().select().from(posts).where(eq(posts.id, id)).get());
});
