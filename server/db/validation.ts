import { createSchemaFactory } from 'drizzle-zod';
import { z } from 'zod';
import { leads, leadStatuses, posts, projects, publicationStatuses } from './schema';

// Даты из JSON приходят строками: приводим их к Date
const { createInsertSchema, createUpdateSchema } = createSchemaFactory({ coerce: { date: true } });

// Уточнения задаются функциями: так drizzle-zod сама добавляет optional/nullable по колонке
const slug = (s: z.ZodString) =>
  s
    .trim()
    .min(1)
    .max(200)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Только латиница в нижнем регистре, цифры и дефисы');

const nonEmpty = <T extends Record<string, unknown>>(value: T) => Object.keys(value).length > 0;
const nonEmptyMessage = { message: 'Нет полей для обновления' };

const system = { id: true, createdAt: true, updatedAt: true } as const;

// Объекты каталога
const projectFields = {
  slug,
  title: (s: z.ZodString) => s.trim().min(1).max(200),
  price: (s: z.ZodInt) => s.nonnegative(),
  area: (s: z.ZodNumber) => s.positive(),
  rooms: (s: z.ZodInt) => s.nonnegative(),
  images: () => z.array(z.string().min(1)),
};

export const projectInsertSchema = createInsertSchema(projects, projectFields).omit(system);
export const projectUpdateSchema = createUpdateSchema(projects, projectFields)
  .omit(system)
  .refine(nonEmpty, nonEmptyMessage);

// Заявки
const leadFields = {
  name: (s: z.ZodString) => s.trim().min(1).max(200),
  phone: (s: z.ZodString) => s.trim().min(5).max(32),
  email: () => z.email(),
  message: (s: z.ZodString) => s.max(5000),
};

export const leadInsertSchema = createInsertSchema(leads, leadFields).omit(system);
export const leadPublicInsertSchema = leadInsertSchema.pick({
  name: true,
  phone: true,
  email: true,
  message: true,
  projectId: true,
  source: true,
});
export const leadUpdateSchema = createUpdateSchema(leads, leadFields)
  .omit(system)
  .refine(nonEmpty, nonEmptyMessage);

// Посты
const postFields = {
  slug,
  title: (s: z.ZodString) => s.trim().min(1).max(200),
};

export const postInsertSchema = createInsertSchema(posts, postFields).omit(system);
export const postUpdateSchema = createUpdateSchema(posts, postFields)
  .omit(system)
  .refine(nonEmpty, nonEmptyMessage);

// Настройки
export const settingKeySchema = z
  .string()
  .trim()
  .min(1)
  .max(100)
  .regex(/^[a-zA-Z0-9_.-]+$/);
export const settingInsertSchema = z.object({ key: settingKeySchema, value: z.json() });
export const settingUpdateSchema = z.object({ value: z.json() });

// Фильтры списков
export const publicationListQuery = z.object({ status: z.enum(publicationStatuses).optional() });
export const leadListQuery = z.object({
  status: z.enum(leadStatuses).optional(),
  projectId: z.coerce.number().int().positive().optional(),
});
