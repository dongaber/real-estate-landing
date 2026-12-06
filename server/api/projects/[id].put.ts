import { eq } from 'drizzle-orm';
import { projects } from '~~/server/db/schema';
import { projectUpdateSchema } from '~~/server/db/validation';

export default defineEventHandler(async (event) => {
  const id = getIdParam(event);
  const data = await readValidatedJson(event, projectUpdateSchema);

  return assertFound(
    withDbErrors(() =>
      useDb().update(projects).set(data).where(eq(projects.id, id)).returning().get(),
    ),
  );
});
