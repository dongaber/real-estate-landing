// Простое ограничение попыток в памяти процесса. При нескольких инстансах
// или перезапуске счётчики не общие, для одного сервера этого достаточно.
const attempts = new Map<string, { count: number; resetAt: number }>();

export function assertNotRateLimited(key: string, limit: number) {
  const entry = attempts.get(key);
  if (entry && entry.resetAt > Date.now() && entry.count >= limit) {
    const retryAfter = Math.ceil((entry.resetAt - Date.now()) / 1000);
    throw createError({
      statusCode: 429,
      statusMessage: 'Too Many Requests',
      data: { retryAfter },
    });
  }
}

export function registerFailedAttempt(key: string, windowMs: number) {
  const now = Date.now();
  const entry = attempts.get(key);

  if (!entry || entry.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + windowMs });
  } else {
    entry.count++;
  }

  // Чистим устаревшие записи, чтобы карта не росла бесконечно
  if (attempts.size > 10_000) {
    for (const [k, v] of attempts) if (v.resetAt <= now) attempts.delete(k);
  }
}

export function resetAttempts(key: string) {
  attempts.delete(key);
}
