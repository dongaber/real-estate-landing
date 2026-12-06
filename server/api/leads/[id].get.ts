import { eq } from 'drizzle-orm';
import { leads } from '~~/server/db/schema';

export default defineEventHandler((event) => {
  const id = getIdParam(event);

  return assertFound(
    useDb()
      .query.leads.findFirst({
        where: eq(leads.id, id),
        with: { project: { columns: { id: true, slug: true, title: true } } },
      })
      .sync(),
  );
});
