import { eq } from 'drizzle-orm';
import { settings } from '~~/server/db/schema';

export default defineEventHandler((event) => {
  const key = getRouterParam(event, 'key', { decode: true })!;

  return assertFound(useDb().select().from(settings).where(eq(settings.key, key)).get());
});
