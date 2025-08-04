"use server"
import { prisma } from "@/app/server/db/connexion";
import { Pages, Routes } from "@/constants/enums";
import { getCurrentLocale } from "@/lib/getCurrentLocale"
import getTrans from "@/lib/translation";
import { addCategorySchema, updateCategorySchema } from "@/validation/category";
import { revalidatePath } from "next/cache";

export const addCategory = async (prevSatet:unknown,formData:FormData) => {
    const locale = await getCurrentLocale();
    const translations = await getTrans(locale);
    const result   = addCategorySchema(translations).safeParse(
        Object.fromEntries(formData.entries())
    )


    if(result.success === false){
        return {
            error: result.error.formErrors.fieldErrors,
            status:400
        
        }
    }
    const data = result.data ;
    try {
        await  prisma.category.create({
            data,
        })

        
        revalidatePath(`/${locale}/${Routes.ADMIN}/${Pages.CATEGORIES}`)
        revalidatePath(`/${locale}/${Routes.MENU }`)

        return{
            status:201,
            message:translations.messages.categoryAdded
        }

        
    } catch (error) {
        console.log(error)
        return {
            error: translations.messages.unexpectedError,
            status:500
        }
    }

}

export const updateCategory = async (
    id: string,
    prevState: unknown,
    formData: FormData
  ) => {
    const locale = await getCurrentLocale();
    const translations = await getTrans(locale);
    const result = updateCategorySchema(translations).safeParse(
      Object.fromEntries(formData.entries())
    );
    if (result.success === false) {
      return {
        error: result.error.formErrors.fieldErrors,
        status: 400,
      };
    }
    const data = result.data;
  
    try {
      await prisma.category.update({
        where: {
          id,
        },
        data: {
          name: data.categoryName,
        },
      });
      revalidatePath(`/${locale}/${Routes.ADMIN}/${Pages.CATEGORIES}`);
      revalidatePath(`/${locale}/${Routes.MENU}`);
  
      return {
        status: 200,
        message: translations.messages.updateCategorySuccess,
      };
    } catch (error) {
      console.error(error);
      return {
        status: 500,
        message: translations.messages.unexpectedError,
      };
    }
  };
  



export const deleteCategory = async (id: string) => {
    const locale = await getCurrentLocale();
    const translations = await getTrans(locale);
  
    try {
      await prisma.category.delete({
        where: {
          id,
        },
      });
      revalidatePath(`/${locale}/${Routes.ADMIN}/${Pages.CATEGORIES}`);
      revalidatePath(`/${locale}/${Routes.MENU}`);
      return {
        status: 200,
        message: translations.messages.deleteCategorySuccess,
      };
    } catch (error) {
      console.error(error);
      return {
        status: 500,
        message: translations.messages.unexpectedError,
      };
    }
  };