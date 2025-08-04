import Image from "next/image"
import type { ProductWithRelations } from "@/types/product"
import AddToCart from "./addToCart"

function MenuItems({ product }: { product: ProductWithRelations }) {
  return (
    <>
      <div
        key={product.id}
        className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 border border-amber-100"
      >
        <div className="relative">
          <div className="h-48 overflow-hidden">
            {/* Colorful gradient background under image */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-300 to-purple-300 opacity-10"></div>
          <Image
          src={
            product.image?.includes("unsplash.com")
              ? product.image.replace("unsplash.com/photos", "images.unsplash.com/photo")
              : product.image || "/placeholder.svg"
          }
          alt={product.name}
          width={300}
          height={200}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />

          </div>
          {product.badge && (
            <div className="absolute top-4 right-4 bg-purple-800 text-white text-xs font-bold px-3 py-1 rounded-full">
              {product.badge}
            </div>
          )}
          {/* Decorative circle */}
          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-amber-400 rounded-full opacity-20"></div>
        </div>

        <div className="p-6 relative">
          <h3 className="text-xl font-bold text-purple-900 mb-2">{product.name}</h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>

          <div className="flex justify-between items-center">
            <span className="text-xl font-bold text-amber-600">{product.basePrice.toFixed(2)} MAD</span>
            <AddToCart product={product} />
          </div>
        </div>
      </div>
    </>
  )
}

export default MenuItems
