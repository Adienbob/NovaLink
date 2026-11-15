"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, FormProvider, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Loader2 } from "lucide-react";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

import { VariantFields } from "./variant-fields";
import { getErrorMessage } from "../helpers/map-db-error";
import { editVariantFormSchema, EditVariantFormValues } from "../schema/edit-variant-schema";
import { editVariant } from "../actions/edit-variant";

interface EditVariantFormProps {
   productId: string;
   variant: any | null; 
   open: boolean;
   onOpenChange: (open: boolean) => void;
}

const toDefaults = (v: any): EditVariantFormValues => ({
   variant: {
      variant_name: v?.variant_name ?? "",
      sku: v?.sku ?? "",
      price: Number(v?.price ?? 0),
      base_price_usd: v?.base_price_usd != null ? Number(v.base_price_usd) : null,
      stock_quantity: Number(v?.stock_quantity ?? 0),
      attributes: Array.isArray(v?.attributes) ? v.attributes : [],
      is_active: v?.is_active ?? true,
   },
});

export function EditVariantForm({ productId, variant, open, onOpenChange }: EditVariantFormProps) {
   const router = useRouter();
   const t = useTranslations("StaffEditVariant");
   const [serverError, setServerError] = useState<string | null>(null);

   const methods = useForm<EditVariantFormValues>({
      resolver: zodResolver(editVariantFormSchema),
      defaultValues: toDefaults(variant),
   });

   const { handleSubmit, reset, control, formState: { isSubmitting } } = methods;

   useEffect(() => {
      if (open && variant) {
         reset(toDefaults(variant));
         setServerError(null);
      }
   }, [open, variant, reset]);

   const onSubmit = async (values: EditVariantFormValues) => {
      if (!variant) return;
      setServerError(null);
      try {
         await editVariant({ productId, variantId: variant.id, ...values });
         onOpenChange(false);
         router.refresh();
      } catch (err: any) {
         setServerError(getErrorMessage(err.message));
      }
   };

   return (
      <Dialog open={open} onOpenChange={onOpenChange}>
         <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
         <DialogHeader>
            <DialogTitle>
               {t("titlePrefix")}
               <span className="text-primary">{variant?.variant_name}</span>
            </DialogTitle>
         </DialogHeader>

         <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pt-2">
               {serverError && (
               <Alert variant="destructive"><AlertDescription>{serverError}</AlertDescription></Alert>
               )}

               <VariantFields name="variant" multiple={false} />

               <div className="flex items-center justify-between rounded-md border p-3">
               <Label htmlFor="variant-active" className="text-sm font-medium">
                  {t("active")}
               </Label>
               <Controller
                  control={control}
                  name="variant.is_active"
                  render={({ field }) => (
                     <Switch
                     id="variant-active"
                     checked={field.value}
                     onCheckedChange={field.onChange}
                     />
                  )}
               />
               </div>

               <DialogFooter className="gap-2 sm:gap-0 pt-4 border-t">
               <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
                  {t("cancel")}
               </Button>
               <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  {t("submit")}
               </Button>
               </DialogFooter>
            </form>
         </FormProvider>
         </DialogContent>
      </Dialog>
   );
}