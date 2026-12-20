import { z } from 'zod';
export const phone = z
  .string()
  .transform((v) => v.replace(/[\s-]/g, ''))
  .refine(
    (v) => /^03\d{9}$/.test(v) || /^\+923\d{9}$/.test(v),
    'Enter a Pakistani mobile number, like 0300 1234567.',
  )
  .transform((v) => (v.startsWith('+92') ? '0' + v.slice(3) : v));
export const graphemes = (value: string) =>
  Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(value)).length;
export const cartLine = z.object({
  code: z.string().regex(/^[A-Z]\d{2}$/),
  quantity: z.number().int().min(1).max(20),
  choices: z.record(z.string(), z.string().max(300)).default({}),
});
export const checkout = z.object({
  items: z.array(cartLine).min(1).max(30),
  customer: z.object({
    name: z.string().trim().min(2).max(100),
    phone,
    address: z.string().trim().min(8).max(300),
    city: z.string().trim().min(2).max(80),
    email: z.union([z.email(), z.literal('')]).optional(),
    notes: z.string().max(300).optional(),
  }),
  giftNote: z.string().max(200).optional(),
  discountCode: z.string().max(40).optional(),
  accepted: z.literal(true),
  idempotency: z.uuid(),
});
export const customRequest = z.object({
  itemType: z.enum(['Hoop', 'Tote bag', 'Clothing', 'Gift box', 'Something else']),
  occasion: z.string().max(80).optional(),
  description: z.string().trim().min(10).max(3000),
  stitchText: z.string().max(300).optional(),
  sizeColours: z.string().max(300).optional(),
  quantity: z.coerce.number().int().min(1).max(100),
  neededBy: z.iso.date(),
  budget: z.string().max(100).optional(),
  name: z.string().trim().min(2).max(100),
  phone,
  city: z.string().trim().min(2).max(80),
  email: z.union([z.email(), z.literal('')]).optional(),
  media: z.array(z.string()).max(5).default([]),
});
