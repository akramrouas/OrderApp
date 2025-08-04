"use client";

import FormFields from '@/components/form-fields/form-Fields';
import { Pages, Routes } from '@/constants/enums';
import useFormFields from '@/hooks/useFormFieds';
import { IFormField } from '@/types/app';
import { Translations } from '@/types/translations';
import { Loader } from 'lucide-react';
import { signIn } from "next-auth/react";
import { useRouter, useParams } from 'next/navigation';
import { useRef, useState } from 'react';
import { toast } from "sonner";

// Fonction pour afficher un toast d'erreur stylisé
const showErrorToast = (message: string) => {
  toast(message, {
    style: {
      background: "#f8d7da", 
      color: "#721c24", 
      borderRadius: "8px",
      border: "1px solid #f5c6cb", 
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)", 
      padding: "16px", 
      fontSize: "16px",
      fontWeight: "500", 
    },
    icon: "❌",
  });
};

export default function Form({translations}:{translations:Translations}) {
  const { getFormFields } = useFormFields({ slug: Pages.LOGIN, translation: translations });
  const formFields = getFormFields(); // Retourne un tableau
  const formRef = useRef<HTMLFormElement>(null);
  const [error, setError] = useState({});
  const [isLoading,setIsLoading] = useState(false);
  const router = useRouter();
  const {locale}  = useParams();


  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formRef.current) return;
    const formData = new FormData(formRef.current);
    const data: Record<string, string> = {};
    formData.forEach((value, key) => {
      data[key] = value.toString();
    });

    try {
      setIsLoading(true)
      const res = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (res?.error) {
        const validationError = JSON.parse(res?.error).validationError;
        setError(validationError);
        const responseError = JSON.parse(res?.error).responseError;

        if (responseError) {
          showErrorToast(responseError); // Affiche le toast d'erreur stylisé
        }
      }
      if (res?.ok) {
        toast(translations.messages.loginSuccessful, {
          style: {
            backgroundColor: "#4CAF50", // Vert pour le succès
            color: "#ffffff", // Texte blanc
            border: "1px solid #388E3C", // Bordure verte plus sombre
            borderRadius: "8px", // Coins arrondis pour un look moderne
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)", // Ombre subtile
            padding: "16px", // Espacement interne
            fontSize: "16px", // Texte clair
            fontWeight: "600", // Texte semi-gras pour une meilleure lisibilité
            transition: "all 0.3s ease-in-out", // Animation de transition douce
          },
          icon: "✅", // Icône de succès
        });
        router.replace(`/${locale}/${Routes.PROFILE}`)

      }
      
    } catch (error) {
      console.log(error);
    } finally{
      setIsLoading(false)
    }
  };

  return (
    <>
      <form onSubmit={onSubmit} ref={formRef}>
        <div className="space-y-6">
          {formFields.map((field: IFormField) => {
            return <FormFields key={field.name} {...field} error={error} />;
          })}
        </div>
        <div className="mt-6">
          <button
            type="submit"
            className="w-full py-2 px-4 rounded-full bg-gradient-to-r from-purple-700 to-violet-800 text-white text-lg font-semibold hover:from-purple-800 hover:to-violet-900 transition duration-200 shadow-lg hover:shadow-xl
            "
            disabled={isLoading}
          >
              {isLoading ? (
                <Loader 
                  className="animate-spin mx-auto text-violet-100 h-6 w-6"
                />
              ) : (
                translations.auth.login.submit
              )}
          </button>
        </div>
      </form>
    </>
  );
}
