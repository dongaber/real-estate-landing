import { desc, eq, sql } from 'drizzle-orm';
import { posts } from '~~/server/db/schema';
import { publicationListQuery } from '~~/server/db/validation';

export default defineEventHandler((event) => {
  const { status } = getValidatedQueryParams(event, publicationListQuery);

  return useDb()
    .select()
    .from(posts)
    .where(status ? eq(posts.status, status) : undefined)
    .orderBy(sql`${posts.publishedAt} is null`, desc(posts.publishedAt), desc(posts.createdAt))
    .all();
});
