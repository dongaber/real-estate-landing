import { eq } from 'drizzle-orm';
import { leads } from '~~/server/db/schema';
import { leadUpdateSchema } from '~~/server/db/validation';

export default defineEventHandler(async (event) => {
  const id = getIdParam(event);
  const data = await readValidatedJson(event, leadUpdateSchema);

  return assertFound(
    withDbErrors(() => useDb().update(leads).set(data).where(eq(leads.id, id)).returning().get()),
  );
});
