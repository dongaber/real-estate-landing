import { desc, eq, sql } from 'drizzle-orm';
import { posts } from '~~/server/db/schema';
import { publicationListQuery } from '~~/server/db/validation';

export default defineEventHandler((event) => {
  const query = getValidatedQueryParams(event, publicationListQuery);
  // Без входа доступны только опубликованные
  const status = event.context.user ? query.status : 'published';

  return useDb()
    .select()
    .from(posts)
    .where(status ? eq(posts.status, status) : undefined)
    .orderBy(sql`${posts.publishedAt} is null`, desc(posts.publishedAt), desc(posts.createdAt))
    .all();
});
