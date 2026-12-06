import { eq } from 'drizzle-orm';
import { projects } from '~~/server/db/schema';

export default defineEventHandler((event) => {
  const id = getIdParam(event);

  assertFound(
    useDb().delete(projects).where(eq(projects.id, id)).returning({ id: projects.id }).get(),
  );

  setResponseStatus(event, 204);
  return null;
});
