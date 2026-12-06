import { and, desc, eq } from 'drizzle-orm';
import { leads } from '~~/server/db/schema';
import { leadListQuery } from '~~/server/db/validation';

export default defineEventHandler((event) => {
  const { status, projectId } = getValidatedQueryParams(event, leadListQuery);

  return useDb()
    .select()
    .from(leads)
    .where(
      and(
        status ? eq(leads.status, status) : undefined,
        projectId ? eq(leads.projectId, projectId) : undefined,
      ),
    )
    .orderBy(desc(leads.createdAt), desc(leads.id))
    .all();
});
