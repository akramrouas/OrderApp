import { authOptions } from "@/app/server/auth"
import { Languages, Pages, Routes, UserRole } from "@/constants/enums"
import type { Locale } from "@/i18n.config"
import getTrans from "@/lib/translation"
import { ArrowRightCircle, Plus, Package, TrendingUp, Star } from "lucide-react"
import { getServerSession } from "next-auth"
import Link from "next/link"
import { redirect } from "next/navigation"
import MenuItems from "./_components/MenuItems"
import { getProducts } from "@/app/server/db/product"

async function MenuItemsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const session = await getServerSession(authOptions)
  const translation = await getTrans(locale)
  const products = await getProducts()

  if (!session) {
    redirect(`/${locale}/${Routes.AUTH}/${Pages.LOGIN}`)
  }
  if (session && session.user.role !== UserRole.ADMIN) {
    redirect(`/${locale}/${Routes.PROFILE}`)
  }

  // Calculate stats for dashboard
  const totalProducts = products.length
  const activeProducts = products.filter((p) => p.isActive !== false).length
  const featuredProducts = products.filter((p) => p.isFeatured === true).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Majestic Header Section */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-48 translate-x-48 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-32 -translate-x-32 blur-3xl"></div>
        </div>

        <main className="relative">
          <section className="py-16">
            <div className="container mx-auto px-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                {/* Hero Content */}
                <div className="text-white flex-1">
                  <h1 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight">Menu Management</h1>
                  <p className="text-xl text-indigo-100 mb-8 max-w-2xl leading-relaxed">
                    Create, manage, and optimize your restaurant's menu items with our powerful administration tools.
                  </p>

                  {/* Stats Dashboard */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                      <div className="flex items-center">
                        <div className="bg-white/20 rounded-full p-3 mr-4">
                          <Package className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-white">{totalProducts}</p>
                          <p className="text-indigo-100 text-sm font-medium">Total Items</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                      <div className="flex items-center">
                        <div className="bg-white/20 rounded-full p-3 mr-4">
                          <TrendingUp className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-white">{activeProducts}</p>
                          <p className="text-indigo-100 text-sm font-medium">Active Items</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                      <div className="flex items-center">
                        <div className="bg-white/20 rounded-full p-3 mr-4">
                          <Star className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-white">{featuredProducts}</p>
                          <p className="text-indigo-100 text-sm font-medium">Featured</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="flex-shrink-0">
                  <Link
                    href={`/${locale}/${Routes.ADMIN}/${Pages.MENU_ITEMS}/${Pages.NEW}`}
                    className="group inline-flex items-center justify-center bg-white text-indigo-600 font-bold py-4 px-8 rounded-2xl shadow-2xl border-2 border-white/30 transition-all duration-300 transform hover:scale-105 hover:shadow-3xl hover:bg-indigo-50 backdrop-blur-sm"
                  >
                    <Plus className="w-6 h-6 mr-3 transition-transform duration-300 group-hover:rotate-90" />
                    {translation.admin["menuItems"].createNewMenuItem}
                    <ArrowRightCircle
                      className={`ml-3 w-6 h-6 transition-transform duration-300 group-hover:translate-x-1 ${locale === Languages.ARABIC ? "rotate-180 group-hover:-translate-x-1" : ""}`}
                    />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Main Content Section */}
      <div className="relative -mt-12">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-200/60 overflow-hidden">
            {/* Content Header */}
            <div className="bg-gradient-to-r from-slate-50 to-blue-50 px-8 py-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-2">Your Menu Collection</h2>
                  <p className="text-slate-600">Manage and organize your restaurant's offerings</p>
                </div>
                <div className="hidden md:flex items-center space-x-3">
                  <button className="px-4 py-2 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-200 font-medium">
                    Filter
                  </button>
                  <button className="px-4 py-2 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-200 font-medium">
                    Sort
                  </button>
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="p-8">
              <MenuItems products={products} />
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-gradient-to-l from-indigo-100/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-gradient-to-r from-purple-100/20 to-transparent rounded-full blur-3xl"></div>
      </div>
    </div>
  )
}

export default MenuItemsPage
