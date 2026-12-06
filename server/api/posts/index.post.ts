import { posts } from '~~/server/db/schema';
import { postInsertSchema } from '~~/server/db/validation';

export default defineEventHandler(async (event) => {
  const data = await readValidatedJson(event, postInsertSchema);

  // При публикации без даты ставим текущую
  if (data.status === 'published' && !data.publishedAt) {
    data.publishedAt = new Date();
  }

  const post = withDbErrors(() => useDb().insert(posts).values(data).returning().get());

  setResponseStatus(event, 201);
  return post;
});
