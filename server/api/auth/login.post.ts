import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { users } from '~~/server/db/schema';

const loginSchema = z.object({
  login: z.string().trim().min(1).max(100),
  password: z.string().min(1).max(200),
});

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

// Хеш-пустышка: при несуществующем логине всё равно проверяем пароль,
// чтобы по времени ответа нельзя было понять, есть ли такой пользователь
let dummyHash: Promise<string> | undefined;

export default defineEventHandler(async (event) => {
  const rateKey = `login:${getRequestIP(event) ?? 'unknown'}`;
  assertNotRateLimited(rateKey, MAX_ATTEMPTS);

  const { login, password } = await readValidatedJson(event, loginSchema);

  const user = useDb().select().from(users).where(eq(users.login, login)).get();
  const hash = user?.passwordHash ?? (await (dummyHash ??= hashPassword('dummy-password')));
  const valid = (await verifyPassword(hash, password)) && !!user;

  if (!valid) {
    registerFailedAttempt(rateKey, WINDOW_MS);
    throw createError({ statusCode: 401, statusMessage: 'Invalid login or password' });
  }

  resetAttempts(rateKey);

  // Пересчитываем хеш, если изменились параметры scrypt
  if (passwordNeedsReHash(user.passwordHash)) {
    useDb()
      .update(users)
      .set({ passwordHash: await hashPassword(password) })
      .where(eq(users.id, user.id))
      .run();
  }

  await replaceUserSession(event, {
    user: { id: user.id, login: user.login },
    loggedInAt: Date.now(),
  });

  return { user: { id: user.id, login: user.login } };
});
