import z from 'zod';

export const phoneSchema = z.object({
  code: z.string(),
  number: z.string().regex(/\(\d{3}\) \d{3}-\d{4}/, 'Неверный формат телефона'),
});

export const schema = z.object({
  name: z.string().min(2, 'Имя должно содержать минимум 2 символа'),
  phone: phoneSchema,
  email: z.string().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Неверный формат email'),
  description: z.string().min(10, 'Описание должно содержать минимум 10 символов'),
});

export type FormFields = z.infer<typeof schema>;
