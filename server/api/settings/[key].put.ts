import { settings } from '~~/server/db/schema';
import { settingKeySchema, settingUpdateSchema } from '~~/server/db/validation';

// Создаёт настройку или обновляет существующую
export default defineEventHandler(async (event) => {
  const key = settingKeySchema.safeParse(getRouterParam(event, 'key', { decode: true }));
  if (!key.success) throw createError({ statusCode: 400, statusMessage: 'Invalid key' });

  const { value } = await readValidatedJson(event, settingUpdateSchema);

  return useDb()
    .insert(settings)
    .values({ key: key.data, value })
    .onConflictDoUpdate({ target: settings.key, set: { value, updatedAt: new Date() } })
    .returning()
    .get();
});
