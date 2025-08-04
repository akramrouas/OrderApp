"use client"

import type { Category } from "@/generated/prisma"
import type { Translations } from "@/types/translations"
import { motion } from "framer-motion"
import { FolderIcon } from "lucide-react"
import DeleteCategory from "./deleteCategory"
import EditCategory from "./EditCategory"

interface CategoryItemProps {
  categorie: Category
  translations: Translations
}

function CategoryItem({ categorie, translations }: CategoryItemProps) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className="group relative bg-white border border-purple-200 hover:border-purple-300 p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 flex justify-between items-center gap-4"
    >
      <div className="flex items-center gap-3 flex-1">
        <div className="p-2 bg-purple-100 rounded-lg text-purple-800">
          <FolderIcon className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-purple-900 font-medium text-base group-hover:text-purple-800 transition-colors">
            {categorie.name}
          </h3>
          <p className="text-xs text-gray-600">ID: {categorie.id.substring(0, 8)}...</p>
        </div>
      </div>

      <div className="flex items-center gap-2 opacity-90 group-hover:opacity-100 transition-opacity">
        <EditCategory translations={translations} category={categorie} />
        <DeleteCategory id={categorie.id} translations={translations} />
      </div>

      <div className="absolute left-0 top-0 w-1 h-full bg-amber-500 rounded-l-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </motion.li>
  )
}

export default CategoryItem
