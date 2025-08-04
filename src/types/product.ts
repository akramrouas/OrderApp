import type { Product, Size, Extra } from "@/generated/prisma"

export type ProductWithRelations = Product & {
  sizes: Size[]
  extras: Extra[]
  badge?: string 
}
