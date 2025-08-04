"use server"
import { Pages, Routes } from "@/constants/enums";
import { PrismaClient, UserRole } from "@/generated/prisma"
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";
import { updateProfileShema } from "@/validation/profile";
import { revalidatePath } from "next/cache";

// Supprimer le paramètre isAdmin et le récupérer du formData
export const updateProfile = async (prevState: unknown, formData: FormData) => {
  
    const prisma = new PrismaClient();
    const locale = await getCurrentLocale();
    const translations = await getTrans(locale);
  
    const isAdminRaw = formData.get('isAdmin');
    const isAdmin = isAdminRaw === 'true';
    
    // Créer un objet avec les données du formulaire pour la validation
    const formDataObject = Object.fromEntries(formData.entries());
    
    const result = updateProfileShema(translations).safeParse(formDataObject);
  
    if (result.success === false) {
      return {
        error: result.error.formErrors.fieldErrors,
        formData,
      };
    }
  
    const data = result.data;
    const imageFile = data.image as File;
    const imageUrl = Boolean(imageFile.size)
    ? await getImageUrl(imageFile)
    : undefined;  
    try {
      const user = await prisma.user.findUnique({
        where: {
          email: data.email,
        },
      });
      if (!user) {
        return {
          error: translations.messages.userNotFound,
          status: 401,
          formData,
        };
      }
      await prisma.user.update({
        where: {
          email: user.email,
        },
        data: {
          ...data,
          image: imageUrl ?? user.image,
          role: isAdmin ? UserRole.ADMIN : UserRole.USER
        },
      });

      revalidatePath(`/${locale}/${Routes.PROFILE}`)
      revalidatePath(`/${locale}/${Routes.ADMIN}`)
      revalidatePath(`/${locale}/${Routes.ADMIN}/${Pages.USERS}`)
      revalidatePath(`/${locale}/${Routes.ADMIN}/${Pages.USERS}/${user.id}/${Pages.EDIT}`)

      return {
        status: 200,
        message: translations.messages.updateProfileSuccess,
      };
  
    } catch (error) {
      console.error(error);
      return {
        status: 500,
        error: translations.messages.unexpectedError,
      };
    }
  };
  
const getImageUrl =  async (imageFile:File) => {
    const formData   = new FormData();
    formData.append("file", imageFile);
    formData.append("pathName","profile_images")

    try {
        const response  = await fetch(
            `${process.env.NEXT_PUBLIC_BASE_URL}/api/upload`, {
                method: "POST",
                body: formData ,
            }
        )
        const image = await response.json() as {url:string}
        return image.url;
        
    } catch (error) {
        console.log("Eroor Uploading to File :",error);
        return undefined;
    }
}