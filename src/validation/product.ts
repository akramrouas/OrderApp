import { Translations } from "@/types/translations";
import { z } from "zod";

const imageValidation = (translations: Translations, isRequired: boolean) => {
  return !isRequired
    ? z.custom((val) => val instanceof File)
    : z.custom(
        (val) => {
          if (typeof val !== "object" || !val) {
            return false;
          }
          if (!(val instanceof File)) {
            return false;
          }
          const validMimeTypes = ["image/jpeg", "image/png", "image/avif"];
          return validMimeTypes.includes(val.type);
        },
        {
          message:
            translations.admin["menuItems"].form.image.validation.required,
        }
      );
};
const getCommonValidations = (translations: Translations) => {
  return {
    name: z.string().trim().min(1, {
      message: translations.admin["menuItems"].form.name.validation?.required,
    }),
    description: z.string().trim().min(1, {
      message:
        translations.admin["menuItems"].form.description.validation?.required,
    }),
    basePrice: z.string().min(1, {
      message:
        translations.admin["menuItems"].form.basePrice.validation?.required,
    }),
    categoryId: z.string().min(1, {
      message:
        translations.admin["menuItems"].form.category.validation.required,
    }),
  };
};
export const addProductSchema = (translations: Translations) => {
  return z.object({
    ...getCommonValidations(translations),
    image: imageValidation(translations, true),
  });
};
export const updateProductSchema = (translations: Translations) => {
  return z.object({
    ...getCommonValidations(translations),
    image: imageValidation(translations, false),
  });
};