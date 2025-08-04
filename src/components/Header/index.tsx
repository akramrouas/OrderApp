import Link from "../link/index"
import NavBar from "./navBar"
import { getCurrentLocale } from "@/lib/getCurrentLocale"
import getTrans from "@/lib/translation" 
import LanguageSwitcher from "./languageSwitcher"
import AuthButtons from "./auth-button"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/server/auth"

 async function Header() {
  const locale = await getCurrentLocale();
  const translations  = await getTrans(locale)
  const initialSession  = await getServerSession(authOptions);
  return (
    <header className="bg-gradient-to-r from-purple-900 via-violet-800 to-purple-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link href={`/${locale}`} className="transition-all duration-300 hover:opacity-90 flex items-center">
          <div className="w-12 h-12 mr-3">
            <svg width="100%" height="100%" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Crown */}
              <path d="M60 10L70 25H50L60 10Z" fill="#FFD700" stroke="#8B5CF6" strokeWidth="2" />
              <path d="M40 25L50 25L45 15L40 25Z" fill="#FFD700" stroke="#8B5CF6" strokeWidth="2" />
              <path d="M80 25L70 25L75 15L80 25Z" fill="#FFD700" stroke="#8B5CF6" strokeWidth="2" />

              {/* Taco Shell */}
              <path
                d="M20 50C20 40 35 30 60 30C85 30 100 40 100 50C100 80 85 100 60 100C35 100 20 80 20 50Z"
                fill="#F0C05A"
                stroke="#8B5CF6"
                strokeWidth="3"
              />

              {/* Lettuce */}
              <path
                d="M30 45C40 40 50 45 60 40C70 45 80 40 90 45C85 55 75 60 60 60C45 60 35 55 30 45Z"
                fill="#4ADE80"
                stroke="#2E7D32"
                strokeWidth="1"
              />

              {/* Tomatoes */}
              <circle cx="40" cy="65" r="6" fill="#EF4444" stroke="#991B1B" strokeWidth="1" />
              <circle cx="60" cy="70" r="6" fill="#EF4444" stroke="#991B1B" strokeWidth="1" />
              <circle cx="80" cy="65" r="6" fill="#EF4444" stroke="#991B1B" strokeWidth="1" />

              {/* Cheese */}
              <path
                d="M35 75C45 80 55 78 65 80C75 78 85 80 90 75C85 85 75 90 60 90C45 90 35 85 30 75C30 75 35 75 35 75Z"
                fill="#FBBF24"
                stroke="#B45309"
                strokeWidth="1"
              />

              {/* Decorative elements */}
              <circle cx="50" cy="55" r="2" fill="#FFFFFF" />
              <circle cx="70" cy="55" r="2" fill="#FFFFFF" />
              <circle cx="45" cy="80" r="2" fill="#FFFFFF" />
              <circle cx="75" cy="80" r="2" fill="#FFFFFF" />
            </svg>
          </div>
          <span className="font-serif font-bold text-xl tracking-wider"> {translations.hero.title} </span>
        </Link>
  {/* Center Navigation */}
          <div className="flex-1 flex justify-center">
          <NavBar translation={translations} initialSession={initialSession} />
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            <AuthButtons translations={translations} initialSession={initialSession} />
            <div className="border-l border-white/20 pl-4">
              <LanguageSwitcher />
            </div>
          </div>
      </div>
    </header>
  )
}

export default Header
