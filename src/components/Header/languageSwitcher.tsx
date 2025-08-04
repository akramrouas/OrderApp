"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { Languages } from "@/constants/enums";

const LanguageSwitcher = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { locale } = useParams();

  const switchLanguage = (newLocale: string) => {
    const path =
      pathname?.replace(`/${locale}`, `/${newLocale}`) ?? `/${newLocale}`;
    router.push(path);
  };

  return (
    <div className="flex">
      {locale === Languages.ARABIC ? (
      <Button
      className="border-2 border-gray-300 text-gray-700 bg-white hover:border-gray-500 hover:text-gray-900 transition-all duration-300 rounded-lg px-4 py-2"
      variant="outline"
      onClick={() => switchLanguage(Languages.ENGLISH)}
    >
      English
    </Button>
    
      ) : (
        <Button
          variant="outline"
          className="border-2 border-gray-300 text-gray-700 bg-white hover:border-gray-500 hover:text-gray-900 transition-all duration-300 rounded-lg px-4 py-2"
          onClick={() => switchLanguage(Languages.ARABIC)}
        >
          العربية
        </Button>
      )}
    </div>
  );
};

export default LanguageSwitcher;