import Link from "@/components/link"
import { Pages, Routes } from "@/constants/enums"
import type { Product } from "@/generated/prisma"
import { getCurrentLocale } from "@/lib/getCurrentLocale"
import getTrans from "@/lib/translation"
import { Package, Edit, Eye, Star } from "lucide-react"
import Image from "next/image"

interface MenuItemsProps {
  products: Product[]
}

async function MenuItems({ products }: MenuItemsProps) {
  const locale = await getCurrentLocale()
  const translations = await getTrans(locale)

  if (!products?.length) {
    return (
      <div className="text-center py-20">
        <div className="w-32 h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
          <Package className="w-16 h-16 text-indigo-500" />
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-4">No Menu Items Yet</h3>
        <p className="text-slate-600 text-lg max-w-md mx-auto leading-relaxed">
          {translations.noProductsFound || "Start building your menu by creating your first delicious item"}
        </p>
        <div className="mt-8">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-2xl shadow-lg">
            <Package className="w-5 h-5 mr-2" />
            Get Started
          </div>
        </div>
      </div>
    )
  }

  return (
    <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <li
          key={product.id}
          className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-slate-200/60 overflow-hidden"
        >
          <Link href={`/${locale}/${Routes.ADMIN}/${Pages.MENU_ITEMS}/${product.id}/${Pages.EDIT}`} className="block">
            {/* Image Container */}
            <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
              <Image
                src={product.image || "/placeholder.svg?height=200&width=300"}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />

              {/* Overlay with Actions */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div className="flex space-x-2">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                      <Eye className="w-4 h-4 text-slate-700" />
                    </div>
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                      <Edit className="w-4 h-4 text-slate-700" />
                    </div>
                  </div>
                  {product.isFeatured && (
                    <div className="bg-yellow-500 rounded-full p-2 shadow-lg">
                      <Star className="w-4 h-4 text-white fill-current" />
                    </div>
                  )}
                </div>
              </div>

              {/* Status Badge */}
              <div className="absolute top-4 left-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold shadow-lg ${
                    product.isActive !== false ? "bg-emerald-500 text-white" : "bg-slate-500 text-white"
                  }`}
                >
                  {product.isActive !== false ? "Active" : "Inactive"}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors duration-300 line-clamp-1">
                {product.name}
              </h3>

              {product.description && (
                <p className="text-slate-600 text-sm mb-4 line-clamp-2 leading-relaxed">{product.description}</p>
              )}

              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold text-indigo-600">{product.basePrice}MAD</div>
                <div className="text-xs text-slate-500 bg-slate-50 px-3 py-1 rounded-full">
                  ID: {product.id.slice(-6)}
                </div>
              </div>

              {/* Additional Info */}
              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center">
                    <div className="w-2 h-2 bg-indigo-400 rounded-full mr-2"></div>
                    Category
                  </span>
                  <span className="font-medium">
                    {product.categoryId ? `Cat-${product.categoryId.slice(-4)}` : "Uncategorized"}
                  </span>
                </div>
              </div>
            </div>

            {/* Hover Effect Border */}
            <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-indigo-200 transition-colors duration-300 pointer-events-none"></div>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default MenuItems
