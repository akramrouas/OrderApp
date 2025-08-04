"use client"
import { useState } from "react"
import Link from "../link"
import {  Routes, UserRole } from "@/constants/enums"
import { Menu, X, Home, Info, Phone } from "lucide-react"
import CartButton from "./cartButton"
import { useAppSelector } from "@/redux/hooks"
import { selectCartItems } from "@/redux/features/cart/cartSlice"
import { getCartQuantity } from "@/lib/cart"
import { useParams, usePathname } from "next/navigation"
import { useClientSession } from "@/hooks/useClientSession"
import { Session } from "next-auth"
import { Translations } from "@/types/translations"

function NavBar({translation,initialSession}:{initialSession: Session | null, translation:Translations}) {
  const [isOpen, setIsOpen] = useState(false)
  const cart = useAppSelector(selectCartItems);
  const cartQuantity  = getCartQuantity(cart);
  const {locale} = useParams();
  const pathname = usePathname();
  const session = useClientSession(initialSession);
  const isAdmin = session.data?.user.role === UserRole.ADMIN;

  
  const links = [
    { 
      id: crypto.randomUUID(), 
      title: translation?.hero?.menu || 'Menu', 
      href: Routes.MENU, 
      icon: <Home size={18} /> 
    },
    { 
      id: crypto.randomUUID(), 
      title: translation?.hero?.about || 'About', 
      href: Routes.ABOUT, 
      icon: <Info size={18} /> 
    },
    { 
      id: crypto.randomUUID(), 
      title: translation?.hero?.contact || 'Contact', 
      href: Routes.CONTACT, 
      icon: <Phone size={18} /> 
    },
  ];

  return (
    <nav className="relative">
      {/* Mobile menu button */}
      <button
        className="md:hidden text-white hover:text-yellow-200 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Desktop navigation */}
      <ul className="hidden md:flex items-center space-x-8">
        {links.map((link) => (
          <li key={link.id}>
            <Link
              href={`/${locale}/${link.href}`}
              className={`relative font-medium text-sm uppercase tracking-wider py-2 px-1 transition-all duration-300 hover:text-yellow-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full ${
                pathname.startsWith(`/${locale}/${link.href}`) 
                  ? "text-yellow-400 after:w-full" 
                  : "text-white after:w-0"
              }`}
            >
              {link.title}
            </Link>
          </li>
        ))}
    
        <li>
          <Link
            href={`/${locale}/${Routes.CART}`}
            className="ml-4 bg-transparent text-white hover:bg-white/10 transition-all duration-300 py-2 px-4 rounded-full font-medium text-sm uppercase tracking-wider flex items-center"
            aria-label="View cart"
          >
            <CartButton 
              itemCount={cartQuantity}
              showText={true}
              iconSize={18}
              translation={translation}
              className="text-white"
            />
          </Link>
          
        </li>

        {session.data?.user && (
  <li className="ml-4 mt-2">
    <Link
      href={isAdmin ? `/${locale}/${Routes.ADMIN}` : `/${locale}/${Routes.PROFILE}`}
      className={`
        relative inline-block py-2 px-4 rounded-full font-medium text-sm uppercase
        tracking-wider transition-all duration-300 overflow-hidden group
        ${
          pathname.startsWith(isAdmin 
            ? `/${locale}/${Routes.ADMIN}` 
            : `/${locale}/${Routes.PROFILE}`)
            ? "text-white bg-gradient-to-r from-purple-600 to-amber-600 shadow-lg"
            : "text-white bg-white/10 hover:bg-white/20"
        }
      `}
    >
      <span className="relative z-10">
        {isAdmin ? translation.admin.tabs.profile : translation.profile.title}
      </span>
      
      {/* Effet de fond animé pour les états hover et focus */}
      <span className="absolute inset-0 bg-gradient-to-r from-purple-700 to-amber-700 
                      opacity-0 group-hover:opacity-100 group-focus:opacity-100 
                      transition-opacity duration-300 -z-0"></span>
      
      {/* Animation de bordure */}
      <span className="absolute inset-0 rounded-full border-2 border-transparent 
                      group-hover:border-yellow-400 group-focus:border-yellow-400
                      transition-all duration-300"></span>
    </Link>
  </li>
)}
      </ul>

      {/* Mobile navigation */}
      {isOpen && (
        <div className="absolute top-10 left-0 right-2 text-center w-64 bg-purple-900 shadow-xl rounded-lg p-4 md:hidden z-50 animate-in fade-in slide-in-from-top-5 duration-300">
          <ul className="flex flex-col space-y-2">
            {links.map((link) => (
              <li key={link.id}>
                <Link
                  href={`/${locale}/${link.href}`}
                  className={`flex items-center py-2 px-3 rounded-md transition-all duration-200 ${
                    pathname.startsWith(`/${locale}/${link.href}`)
                      ? "bg-purple-800 text-yellow-400"
                      : "text-white hover:bg-purple-800/50 hover:text-yellow-200"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <span className="mr-3">{link.icon}</span>
                  {link.title}
                </Link>
              </li>
            ))}
           
          </ul>
        </div>
      )}
    </nav>
  )
}

export default NavBar