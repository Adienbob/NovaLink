import { z } from "zod";
import { variantSchema } from "./variant-schema";

export const editVariantSchema = z.object({
   productId: z.string(),
   variantId: z.string(),
   variant: variantSchema.extend({ is_active: z.boolean() }),
});

export const editVariantFormSchema = z.object({
   variant: variantSchema.extend({ is_active: z.boolean() }),
});

export type EditVariantInput = z.infer<typeof editVariantSchema>;
export type EditVariantFormValues = z.infer<typeof editVariantFormSchema>;