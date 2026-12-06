import { leads } from '~~/server/db/schema';
import { leadInsertSchema, leadPublicInsertSchema } from '~~/server/db/validation';

export default defineEventHandler(async (event) => {
  // Форма на сайте может передать только поля заявки, без статуса и заметок
  const schema = event.context.user ? leadInsertSchema : leadPublicInsertSchema;
  const data = await readValidatedJson(event, schema);

  const lead = withDbErrors(() => useDb().insert(leads).values(data).returning().get());

  setResponseStatus(event, 201);
  // Посетителю не отдаём внутренние поля
  return event.context.user ? lead : { id: lead.id };
});
