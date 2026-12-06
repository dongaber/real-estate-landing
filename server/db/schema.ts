// Схема базы данных: https://orm.drizzle.team/docs/sql-schema-declaration
// После изменений выполните `bun run db:generate`, затем `bun run db:migrate`

import { relations, sql } from 'drizzle-orm';
import { index, integer, real, sqliteTable, text } from 'drizzle-orm/sqlite-core';

const timestamps = {
  createdAt: integer('created_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch())`),
  updatedAt: integer('updated_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch())`)
    .$onUpdate(() => new Date()),
};

export const publicationStatuses = ['draft', 'published', 'archived'] as const;
export const leadStatuses = ['new', 'in_progress', 'done', 'rejected'] as const;

// Администраторы
export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  login: text('login').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  ...timestamps,
});

// Объекты каталога
export const projects = sqliteTable(
  'projects',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    slug: text('slug').notNull().unique(),
    title: text('title').notNull(),
    excerpt: text('excerpt'),
    description: text('description'),
    address: text('address'),
    // Цена в рублях
    price: integer('price'),
    // Площадь в м²
    area: real('area'),
    rooms: integer('rooms'),
    coverImage: text('cover_image'),
    images: text('images', { mode: 'json' }).$type<string[]>().notNull().default([]),
    status: text('status', { enum: publicationStatuses }).notNull().default('draft'),
    sortOrder: integer('sort_order').notNull().default(0),
    ...timestamps,
  },
  (t) => [index('projects_status_idx').on(t.status, t.sortOrder)],
);

// Заявки с сайта
export const leads = sqliteTable(
  'leads',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull(),
    phone: text('phone').notNull(),
    email: text('email'),
    message: text('message'),
    // Объект, со страницы которого пришла заявка
    projectId: integer('project_id').references(() => projects.id, { onDelete: 'set null' }),
    // Страница или форма, с которой пришла заявка
    source: text('source'),
    status: text('status', { enum: leadStatuses }).notNull().default('new'),
    // Заметка менеджера
    comment: text('comment'),
    ...timestamps,
  },
  (t) => [
    index('leads_status_idx').on(t.status, t.createdAt),
    index('leads_project_id_idx').on(t.projectId),
  ],
);

// Посты блога
export const posts = sqliteTable(
  'posts',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    slug: text('slug').notNull().unique(),
    title: text('title').notNull(),
    excerpt: text('excerpt'),
    content: text('content').notNull().default(''),
    coverImage: text('cover_image'),
    status: text('status', { enum: publicationStatuses }).notNull().default('draft'),
    publishedAt: integer('published_at', { mode: 'timestamp' }),
    ...timestamps,
  },
  (t) => [index('posts_status_idx').on(t.status, t.publishedAt)],
);

// Настройки сайта: ключ → значение (любой JSON)
export const settings = sqliteTable('settings', {
  key: text('key').primaryKey(),
  value: text('value', { mode: 'json' }).$type<unknown>(),
  updatedAt: timestamps.updatedAt,
});

export const projectsRelations = relations(projects, ({ many }) => ({
  leads: many(leads),
}));

export const leadsRelations = relations(leads, ({ one }) => ({
  project: one(projects, { fields: [leads.projectId], references: [projects.id] }),
}));

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;
export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;
export type Post = typeof posts.$inferSelect;
export type NewPost = typeof posts.$inferInsert;
export type Setting = typeof settings.$inferSelect;
export type NewSetting = typeof settings.$inferInsert;
