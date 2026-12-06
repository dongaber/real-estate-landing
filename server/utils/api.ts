import type { H3Event } from 'h3';
import { z } from 'zod';

function validationError(error: z.ZodError) {
  return createError({
    statusCode: 400,
    statusMessage: 'Validation Error',
    data: z.flattenError(error),
  });
}

/** Читает тело запроса и проверяет его схемой, иначе 400 */
export async function readValidatedJson<T extends z.ZodType>(
  event: H3Event,
  schema: T,
): Promise<z.output<T>> {
  const result = schema.safeParse(await readBody(event));
  if (!result.success) throw validationError(result.error);
  return result.data;
}

/** Проверяет query-параметры схемой, иначе 400 */
export function getValidatedQueryParams<T extends z.ZodType>(
  event: H3Event,
  schema: T,
): z.output<T> {
  const result = schema.safeParse(getQuery(event));
  if (!result.success) throw validationError(result.error);
  return result.data;
}

/** Числовой id из маршрута, иначе 400 */
export function getIdParam(event: H3Event): number {
  const result = z.coerce.number().int().positive().safeParse(getRouterParam(event, 'id'));
  if (!result.success) throw createError({ statusCode: 400, statusMessage: 'Invalid id' });
  return result.data;
}

/** Возвращает запись или бросает 404 */
export function assertFound<T>(row: T | undefined): T {
  if (row === undefined) throw createError({ statusCode: 404, statusMessage: 'Not Found' });
  return row;
}

/** Переводит нарушения ограничений SQLite в понятные HTTP-ошибки */
export function withDbErrors<T>(fn: () => T): T {
  try {
    return fn();
  } catch (error) {
    // Drizzle бросает SqliteError как есть или оборачивает его в DrizzleQueryError (cause)
    const { code, cause } = error as { code?: string; cause?: { code?: string } };
    const sqliteCode = code ?? cause?.code;

    if (
      sqliteCode === 'SQLITE_CONSTRAINT_UNIQUE' ||
      sqliteCode === 'SQLITE_CONSTRAINT_PRIMARYKEY'
    ) {
      throw createError({ statusCode: 409, statusMessage: 'Already exists' });
    }
    if (sqliteCode === 'SQLITE_CONSTRAINT_FOREIGNKEY') {
      throw createError({ statusCode: 422, statusMessage: 'Related record not found' });
    }

    throw error;
  }
}
