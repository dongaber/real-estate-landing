import { leads } from '~~/server/db/schema';
import { leadInsertSchema } from '~~/server/db/validation';

export default defineEventHandler(async (event) => {
  const data = await readValidatedJson(event, leadInsertSchema);

  const lead = withDbErrors(() => useDb().insert(leads).values(data).returning().get());

  setResponseStatus(event, 201);
  return lead;
});
