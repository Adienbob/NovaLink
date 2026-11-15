"use server";

import { supabaseAdmin } from "@/app/lib/supabase/server";
import { requireRole } from "@/app/lib/auth/require-role";
import { EditVariantInput, editVariantSchema } from "../schema/edit-variant-schema";

export async function editVariant(input: EditVariantInput) {
   await requireRole(["admin", "owner"]);

   const { productId, variantId, variant } = editVariantSchema.parse(input);

   const { data, error } = await supabaseAdmin
      .from("product_variants")
      .update({
         variant_name: variant.variant_name,
         sku: variant.sku,
         price: variant.price,
         stock_quantity: variant.stock_quantity,
         attributes: variant.attributes,
         is_active: variant.is_active,
      })
      .eq("id", variantId)
      .eq("product_id", productId)
      .select("id");

   if (error) throw new Error(error.message);
   if (!data?.length) throw new Error("Variant not found");
}