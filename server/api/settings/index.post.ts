import { settings } from '~~/server/db/schema';
import { settingInsertSchema } from '~~/server/db/validation';

export default defineEventHandler(async (event) => {
  const data = await readValidatedJson(event, settingInsertSchema);

  const setting = withDbErrors(() => useDb().insert(settings).values(data).returning().get());

  setResponseStatus(event, 201);
  return setting;
});
