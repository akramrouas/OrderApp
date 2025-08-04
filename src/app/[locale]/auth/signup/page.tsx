import Link from 'next/link';
import { Pages } from '@/constants/enums';
import { Locale } from '@/i18n.config';
import getTrans from '@/lib/translation';
import Form from './_components/form';





const SignUpPage = async ({params}:{params:Promise<{locale:Locale}>}) => {

  const { locale } = await params;
  const translations = await getTrans(locale);
  


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-900 via-violet-800 to-purple-900 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
        <div className="p-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8"> {translations.auth.register.title} </h2>
            <Form translations={translations}/>
          
          
          {/* Sign In Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
            {translations.auth.register.authPrompt.message}
              <Link href={`${Pages.LOGIN}`} className="font-medium text-purple-600 hover:text-purple-500 ml-2">
              {translations.auth.register.authPrompt.loginLinkText}

              </Link>
            </p>
          </div>
        </div>
        
        {/* Decorative Bottom Border */}
        <div className="h-2 bg-gradient-to-r from-purple-900 via-violet-800 to-purple-900"></div>
      </div>
    </div>
  );
};

export default SignUpPage;