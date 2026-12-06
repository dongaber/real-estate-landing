import { projects } from '~~/server/db/schema';
import { projectInsertSchema } from '~~/server/db/validation';

export default defineEventHandler(async (event) => {
  const data = await readValidatedJson(event, projectInsertSchema);

  const project = withDbErrors(() => useDb().insert(projects).values(data).returning().get());

  setResponseStatus(event, 201);
  return project;
});
