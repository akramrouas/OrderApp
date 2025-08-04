"use client"

import { Pages, Routes } from "@/constants/enums"
import type { Translations } from "@/types/translations"
import Link from "next/link"
import { useParams, usePathname } from "next/navigation"
import { User, Grid3X3, UtensilsCrossed, Users, ShoppingCart, Crown } from "lucide-react"

function AdminTabs({ translations }: { translations: Translations }) {
  const pathname = usePathname()
  const { locale } = useParams()

  const tabs = [
    {
      id: crypto.randomUUID(),
      title: translations.admin.tabs.profile,
      href: Routes.ADMIN,
      icon: User,
      gradient: "from-indigo-500 to-purple-600",
      hoverGradient: "from-indigo-600 to-purple-700",
    },
    {
      id: crypto.randomUUID(),
      title: translations.admin.tabs.categories,
      href: `${Routes.ADMIN}/${Pages.CATEGORIES}`,
      icon: Grid3X3,
      gradient: "from-purple-500 to-pink-600",
      hoverGradient: "from-purple-600 to-pink-700",
    },
    {
      id: crypto.randomUUID(),
      title: translations.admin.tabs.menuItems,
      href: `${Routes.ADMIN}/${Pages.MENU_ITEMS}`,
      icon: UtensilsCrossed,
      gradient: "from-blue-500 to-indigo-600",
      hoverGradient: "from-blue-600 to-indigo-700",
    },
    {
      id: crypto.randomUUID(),
      title: translations.admin.tabs.users,
      href: `${Routes.ADMIN}/${Pages.USERS}`,
      icon: Users,
      gradient: "from-emerald-500 to-teal-600",
      hoverGradient: "from-emerald-600 to-teal-700",
    },
    {
      id: crypto.randomUUID(),
      title: translations.admin.tabs.orders,
      href: `${Routes.ADMIN}/${Pages.ORDERS}`,
      icon: ShoppingCart,
      gradient: "from-orange-500 to-red-600",
      hoverGradient: "from-orange-600 to-red-700",
    },
  ]

  const isActiveTab = (href: string) => {
    const hrefArray = href.split("/")
    return hrefArray.length > 1 ? pathname.startsWith(`/${locale}/${href}`) : pathname === `/${locale}/${href}`
  }

  return (
    <div className="relative mt-20">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-50 via-purple-50 to-blue-50 rounded-3xl blur-3xl opacity-30 -z-10 transform scale-110"></div>

      {/* Main Navigation Container */}
      <nav className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-2 mx-auto max-w-fit">
       

        <ul className="flex items-center flex-wrap gap-2 justify-center">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = isActiveTab(tab.href)

            return (
              <li key={tab.id} className="relative">
                <Link
                  href={`/${locale}/${tab.href}`}
                  className={`group relative flex items-center px-6 py-4 rounded-2xl font-semibold text-sm transition-all duration-500 transform hover:scale-105 ${
                    isActive
                      ? `bg-gradient-to-r ${tab.gradient} text-white shadow-2xl shadow-purple-500/25`
                      : "text-slate-600 hover:text-white hover:shadow-xl"
                  }`}
                >
                  {/* Background Gradient for Hover */}
                  {!isActive && (
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${tab.hoverGradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    ></div>
                  )}

                  {/* Icon */}
                  <div className="relative z-10 mr-3">
                    <Icon
                      className={`w-5 h-5 transition-transform duration-300 ${isActive ? "scale-110" : "group-hover:scale-110"}`}
                    />
                  </div>

                  {/* Text */}
                  <span className="relative z-10 whitespace-nowrap">{tab.title}</span>

                  {/* Active Indicator */}
                  {isActive && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full shadow-lg animate-pulse"></div>
                  )}

                  {/* Hover Glow Effect */}
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${tab.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}
                  ></div>
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Bottom Glow */}
        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-purple-300 to-transparent rounded-full opacity-50"></div>
      </nav>

      {/* Floating Particles Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-1/4 w-2 h-2 bg-indigo-400 rounded-full animate-bounce opacity-60"
          style={{ animationDelay: "0s" }}
        ></div>
        <div
          className="absolute top-0 right-1/4 w-1 h-1 bg-purple-400 rounded-full animate-bounce opacity-60"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-0 left-1/3 w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce opacity-60"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>
    </div>
  )
}

export default AdminTabs
