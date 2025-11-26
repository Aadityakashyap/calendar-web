import { z } from "zod";

export const EventSchema = z.object({
  title: z.string().min(1, "Title is required").max(120),
  description: z.string().max(500).optional(),
  start: z.string().or(z.date()),
  end: z.string().or(z.date()),
  color: z.string().optional(),
  allDay: z.boolean().optional(),
});

export type EventInput = z.infer<typeof EventSchema>;
