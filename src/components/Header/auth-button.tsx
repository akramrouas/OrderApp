"use client";

import { signOut } from "next-auth/react";
import { Button } from "../ui/button";
import { Translations } from "@/types/translations";
import { LogOut } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { Pages, Routes } from "@/constants/enums";
import { useClientSession } from "@/hooks/useClientSession";
import { Session } from "next-auth";

function AuthButtons({initialSession, translations }: {initialSession:Session | null , translations: Translations }) {
  const session =   useClientSession(initialSession)
  const router = useRouter();
  const {locale} = useParams();

  return (
    <div className="flex justify-end p-4 gap-4">
      {/* Si l'utilisateur est connecté */}
      {session.data?.user ? (
       <button
       onClick={() => signOut()}
       className="group relative overflow-hidden flex items-center gap-2 
                bg-gradient-to-br from-purple-900 via-violet-800 to-purple-900
                hover:from-purple-950 hover:via-violet-900 hover:to-purple-950
                text-white transition-all duration-300 shadow-lg
                rounded-full px-6 py-3 font-medium"
     >
       {/* Subtle glow effect */}
       <span className="absolute inset-0 w-full h-full bg-gradient-to-r 
                      from-yellow-400/0 via-yellow-400/10 to-yellow-400/0 
                      opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
       
       {/* Yellow accent line */}
       <span className="absolute bottom-0 left-0 h-[2px] w-0 
                      bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
       
       <span className="relative z-10">{translations.hero.logout}</span>
       <LogOut className="w-4 h-4 relative z-10 transition-all duration-300 
                         group-hover:translate-x-1 group-hover:text-yellow-200" />
     </button>
      ) : (
        /* Si l'utilisateur n'est pas connecté */
        <div className="flex items-center gap-6">
          <Button
            onClick={() => router.push(`/${locale}/${Routes.AUTH}/${Pages.LOGIN}`)} // Redirige vers la page de connexion
            className="bg-purple-800 text-white hover:bg-purple-700 hover:text-yellow-200 transition-all duration-300 px-6 py-3 rounded-full font-medium"
          >
            {translations.hero.login}
          </Button>
          <Button
            onClick={() => router.push(`/${locale}/${Routes.AUTH}/${Pages.Register}`)} // Redirige vers la page d'inscription
            className="bg-amber-600 text-white hover:bg-amber-700 transition-all duration-300 px-6 py-3 rounded-full font-medium"
          >
            {translations.hero.signup}
          </Button>
        </div>
      )}
    </div>
  );
}

export default AuthButtons;
