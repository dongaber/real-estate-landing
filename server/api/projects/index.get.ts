import { asc, desc, eq } from 'drizzle-orm';
import { projects } from '~~/server/db/schema';
import { publicationListQuery } from '~~/server/db/validation';

export default defineEventHandler((event) => {
  const { status } = getValidatedQueryParams(event, publicationListQuery);

  return useDb()
    .select()
    .from(projects)
    .where(status ? eq(projects.status, status) : undefined)
    .orderBy(asc(projects.sortOrder), desc(projects.createdAt))
    .all();
});
