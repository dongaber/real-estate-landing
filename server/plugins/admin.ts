import { users } from '~~/server/db/schema';

// Создаёт первого администратора из NUXT_ADMIN_LOGIN / NUXT_ADMIN_PASSWORD,
// если в базе ещё нет пользователей
export default defineNitroPlugin(async () => {
  const { admin } = useRuntimeConfig();
  if (!admin.login || !admin.password) return;

  try {
    const db = useDb();
    if (db.select({ id: users.id }).from(users).limit(1).get()) return;

    db.insert(users)
      .values({ login: admin.login, passwordHash: await hashPassword(admin.password) })
      .run();

    console.info(
      `[auth] Создан администратор «${admin.login}». Уберите NUXT_ADMIN_PASSWORD из окружения.`,
    );
  } catch (error) {
    console.error('[auth] Не удалось создать администратора. Применены ли миграции?', error);
  }
});
