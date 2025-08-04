import Link from "next/link"
import { Routes } from "@/constants/enums"
import { Crown, Heart } from "lucide-react"
import getTrans from "@/lib/translation" 
import { getCurrentLocale } from "@/lib/getCurrentLocale"

export default async function Footer() {
  const locale = await getCurrentLocale();
  const {footer} = await getTrans(locale);

  return (
    <footer className="bg-gradient-to-r from-purple-900 to-purple-800 text-white">
      <div className="container mx-auto px-4 py-4">
        {/* Ligne principale compacte */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Logo simplifié */}
          <div className="flex items-center gap-1">
            <Crown className="w-4 h-4 text-amber-400" />
            <span className="font-bold text-sm">{footer.brand}</span>
          </div>

          {/* Liens essentiels */}
          <div className="flex flex-wrap justify-center gap-3 text-xs">
            {['home', 'menu', 'about', 'contact'].map((link) => (
              <Link 
                key={link}
                href={link === 'home' ? '/' : `/${link}`}
                className="text-purple-100 hover:text-amber-400 transition-colors"
              >
                {footer.links[link as keyof typeof footer.links]}
              </Link>
            ))}
          </div>
        </div>

        {/* Ligne inférieure */}
        <div className="border-t border-purple-700 mt-3 pt-3">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-purple-200">
            <div className="flex items-center gap-1">
              <span>© {new Date().getFullYear()} {footer.copyright}</span>
              <Heart className="w-3 h-3 text-red-400 fill-current" />
            </div>
            <div className="flex gap-3">
              <Link href="/mentions-legales" className="hover:text-amber-400 transition-colors">
                {footer.legal}
              </Link>
              <Link href="/cgv" className="hover:text-amber-400 transition-colors">
                CGV
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}