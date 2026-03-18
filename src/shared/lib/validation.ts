import { z } from 'zod';

export const phoneSchema = z.object({
  phone: z
    .string()
    .min(10, 'Введите номер')
    .regex(/\(\d{3}\) \d{3}-\d{4}/, 'Неверный формат'),
});

export type PhoneForm = z.infer<typeof phoneSchema>;
