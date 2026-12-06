import { eq } from 'drizzle-orm';
import { leads } from '~~/server/db/schema';

export default defineEventHandler((event) => {
  const id = getIdParam(event);

  assertFound(useDb().delete(leads).where(eq(leads.id, id)).returning({ id: leads.id }).get());

  setResponseStatus(event, 204);
  return null;
});
