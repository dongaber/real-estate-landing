import { eq } from 'drizzle-orm';
import { posts } from '~~/server/db/schema';
import { postUpdateSchema } from '~~/server/db/validation';

export default defineEventHandler(async (event) => {
  const id = getIdParam(event);
  const data = await readValidatedJson(event, postUpdateSchema);
  const db = useDb();

  return withDbErrors(() =>
    db.transaction((tx) => {
      const current = assertFound(
        tx.select({ publishedAt: posts.publishedAt }).from(posts).where(eq(posts.id, id)).get(),
      );

      // При первой публикации без даты ставим текущую
      if (data.status === 'published' && data.publishedAt === undefined && !current.publishedAt) {
        data.publishedAt = new Date();
      }

      return tx.update(posts).set(data).where(eq(posts.id, id)).returning().get();
    }),
  );
});
