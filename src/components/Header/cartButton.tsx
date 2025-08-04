"use client"

import { ShoppingCart } from "lucide-react"
import { cn } from "@/lib/utils"
import { Translations } from "@/types/translations"

interface CartButtonProps {
  itemCount: number
  showText?: boolean
  iconSize?: number
  className?: string
  translation:Translations
}

function CartButton({ itemCount, showText = false, iconSize = 20,translation, className }: CartButtonProps) {
  return (
    <div className={cn("flex items-center", className)}>
      <div className="relative">
        <ShoppingCart size={iconSize} className="text-current" />
        {itemCount > 0 && (
          <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-yellow-500 text-[10px] font-bold text-yellow-950">
            {itemCount}
          </span>
        )}
      </div>
      {showText && (
  <span className="ml-2">
    {itemCount > 0 ? `Cart (${itemCount})` : translation.cart.title || "Cart"}
  </span>
)}
    </div>
  )
}

export default CartButton