"use client"
import useFormFields from '@/hooks/useFormFieds';
import { Pages, Routes } from '@/constants/enums';
import { Translations } from '@/types/translations';
import FormFields from '@/components/form-fields/form-Fields';
import { IFormField } from '@/types/app';
import { useActionState,useEffect } from 'react';
import { Loader } from 'lucide-react';
import { signup } from '@/app/server/_actions/auth';
import { ValidationErrors } from '@/validation/auth';
import { toast } from "sonner";
import { useParams, useRouter } from 'next/navigation';




const initialState : {
  message?:string ;
  error?: ValidationErrors ;
  status?: number | null ;
  formData:FormData | null ;
} = {
  message:"",
  error:{},
  status:null,
  formData:null,

};


function Form({translations}:{translations:Translations}) {
  const [state,action,pending] =  useActionState(signup, initialState);

  const router = useRouter() ;
  const {locale}  = useParams();



   const {getFormFields} =  useFormFields({slug:Pages.Register,translation:translations})
   const formFields = getFormFields(); // Retourne un tableau

   useEffect(() => {
    if (state.status && state.message) {
      toast(state.message, {
        className: state.status === 201 ? "text-green" : "text-red",
        style: {
          color: state.status === 201 ? "#4CAF50" : "#F44336", // Texte vert pour succès, rouge pour erreur
          backgroundColor: "#ffffff", // Toujours blanc
          border: `1px solid ${state.status === 201 ? "#388E3C" : "#D32F2F"}`, 
          borderRadius: "8px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          padding: "16px",
          fontSize: "16px",
          fontWeight: "600",
          transition: "all 0.3s ease-in-out",
        },
        icon: state.status === 201 ? "✅" : "❌", // Icône succès ou erreur
      });
    }
    if (state.status === 201) {
        router.replace(`/${locale}/${Routes.AUTH}/${Pages.LOGIN}`)
    }

  }, [locale,router,state.message,state.status]);


  return (
        <form action={action}>
           <div className="space-y-6">
          {formFields.map((field: IFormField) => {
            const fieldValue = state.formData?.get(field.name) as string
            return <FormFields key={field.name} {...field} error={state.error} defaultValue={fieldValue} />;
          })}
        </div>

        <div className="mt-6">
          <button
            type="submit"
            className="w-full py-2 px-4 rounded-full bg-gradient-to-r from-purple-700 to-violet-800 text-white text-lg font-semibold hover:from-purple-800 hover:to-violet-900 transition duration-200 shadow-lg hover:shadow-xl
            "
            disabled={pending}
          >
              {pending ? (
                <Loader 
                  className="animate-spin mx-auto text-violet-100 h-6 w-6"
                />
              ) : (
                translations.auth.register.submit
              )}
          </button>
        </div>
          </form>
  )
}

export default Form