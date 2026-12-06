import { asc } from 'drizzle-orm';
import { settings } from '~~/server/db/schema';

export default defineEventHandler(() => {
  return useDb().select().from(settings).orderBy(asc(settings.key)).all();
});
