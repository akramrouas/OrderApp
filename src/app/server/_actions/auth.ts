"use server"

import { Pages, Routes } from "@/constants/enums"
import { PrismaClient } from "@/generated/prisma"
import { Locale } from "@/i18n.config"
import { getCurrentLocale } from "@/lib/getCurrentLocale"
import getTrans from "@/lib/translation"
import { loginShema, signUpSchema } from "@/validation/auth"
import bcrypt from "bcrypt"
import { revalidatePath } from "next/cache"

export const login = async (credentials:Record<"email" | "password", string> | undefined,locale:Locale) =>{
    const prisma = new PrismaClient();
    const translations =  await getTrans(locale);
    const result = loginShema(translations).safeParse(credentials)

    if(result.success === false) {
        return {
            error:result.error.formErrors.fieldErrors ,
            status:400,
        }
    }
    try {
       const user =  await prisma.user.findUnique({
            where: {
                email: result.data.email ,
            }
        })
        if(!user) {
            return {message:translations.messages.userNotFound,status : 401}
        }
        const hashedPassword = user.password
        const isValidPassword = await bcrypt.compare(result.data.password,hashedPassword)

        if(!isValidPassword) {
            return {message:translations.messages.incorrectPassword,status : 401}
        }
        const {password,...userWithoutPassword} = user 
        return {
            user : userWithoutPassword ,
            status:200 ,
            message:translations.messages.loginSuccessful
        }

    } catch (error) {
        console.error(error)
        return {
            message:translations.messages.unexpectedError ,
            status:500
        }
    }
}

export const signup = async (prevState:unknown,formData:FormData) => {
    const prisma = new PrismaClient();
    const locale = await getCurrentLocale();
    const translations =  await getTrans(locale);
    const result = signUpSchema(translations).safeParse(
        
            Object.fromEntries(formData.entries())
        
    )
    if(result.success === false) {
        return {
            error:result.error.formErrors.fieldErrors ,
            formData,
            
        }
    }

    try {
        const user = await prisma.user.findUnique(
            {
                where: {
                    email: result.data.email ,
                } ,
            }
        )
        
        if(user) {
            return {
                status:409,
                message:translations.messages.userAlreadyExists,
                formData,
            }
        }
        const hashedPassword  = await bcrypt.hash(result.data.password,10);
        const userCreated = await prisma.user.create({
            data: {
                name:result.data.name ,
                email:result.data.email ,
                password:hashedPassword ,
            }

        })
        revalidatePath(`/${locale}/${Routes.ADMIN}/${Pages.USERS}`)
        return {
            status:201 ,
            message:translations.messages.accountCreated,
            userCreated : {
                id:userCreated.id ,
                name:userCreated.name ,
                email:userCreated.email ,
            }
        }
        


    } catch(error) {
        console.log(error) ;
        return  {
        status:500,
        message:translations.messages.unexpectedError
        }
    }

}