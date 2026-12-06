import { eq } from 'drizzle-orm';
import { projects } from '~~/server/db/schema';

export default defineEventHandler((event) => {
  const id = getIdParam(event);

  return assertFound(useDb().select().from(projects).where(eq(projects.id, id)).get());
});
