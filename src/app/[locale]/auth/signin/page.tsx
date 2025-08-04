import Link from "next/link";
import { Pages } from "@/constants/enums";
import Form from "./_components/form";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";

const SignInPage = async () => {
  const locale = await getCurrentLocale();
  const translations = await getTrans(locale);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-violet-800 to-purple-900 p-6">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
        {/* Section d'accueil */}
        <div className="p-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-6 tracking-wide">
            {translations.auth.login.title} !
          </h2>
         

          {/* Formulaire */}
          <Form translations={translations} />

          {/* Option 'Remember Me' */}
          <div className="mt-4 flex items-center justify-between">
            <label className="flex items-center text-sm text-gray-700">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
              />
              <span className="ml-2">{translations.auth.login["remmember me"]}</span>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 mt-4 py-6 text-center bg-gradient-to-r from-violet-100 to-purple-50">
          <p className="text-sm text-gray-700">
            {translations.auth.login.authPrompt.message || "Pas encore inscrit ?"}{" "}
            <Link
              href={`${Pages.Register}`}
              className="font-semibold text-purple-600 hover:underline"
            >
              {translations.auth.login.authPrompt.signUpLinkText || "Inscrivez-vous ici"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
