import z from "zod";

export const TalentCreateSchema = z.object({
  name: z.string().trim().min(1),
  image: z.file().mime(["image/png", "image/webp", "image/jpeg"]).optional(),
});

export type TalentCreateInput = z.infer<typeof TalentCreateSchema>;

export const TalentUpdateSchema = TalentCreateSchema.extend({
  id: z.string().trim().min(1),
});

export type TalentUpdateInput = z.infer<typeof TalentUpdateSchema>;
