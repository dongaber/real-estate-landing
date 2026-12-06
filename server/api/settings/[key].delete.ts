import { eq } from 'drizzle-orm';
import { settings } from '~~/server/db/schema';

export default defineEventHandler((event) => {
  const key = getRouterParam(event, 'key', { decode: true })!;

  assertFound(
    useDb().delete(settings).where(eq(settings.key, key)).returning({ key: settings.key }).get(),
  );

  setResponseStatus(event, 204);
  return null;
});
