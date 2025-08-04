"use client"

import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import type { Translations } from "@/types/translations"
import { Loader, Trash2 } from "lucide-react"
import { useState } from "react"
import { deleteCategory } from "./_actions/category"
import { toast } from "sonner"

type StateType = {
  isLoading: boolean
  message: string
  status: number | null
}

interface DeleteCategoryProps {
  id: string
  translations: Translations
}

function DeleteCategory({ id, translations }: DeleteCategoryProps) {
  const [state, setState] = useState<StateType>({
    isLoading: false,
    message: "",
    status: null,
  })
  const [open, setOpen] = useState(false)

  const handleDelete = async () => {
    try {
      setState((prev) => ({ ...prev, isLoading: true }))
      const res = await deleteCategory(id)
      setState((prev) => ({ ...prev, message: res.message, status: res.status }))

      toast(res.message, {
        className: res.status === 200 ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50",
        style: {
          color: res.status === 200 ? "#059669" : "#DC2626",
          backgroundColor: res.status === 200 ? "#F0FDF4" : "#FEF2F2",
          border: `1px solid ${res.status === 200 ? "#BBF7D0" : "#FECACA"}`,
          borderRadius: "12px",
          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
          padding: "16px 20px",
          fontSize: "14px",
          fontWeight: "500",
          transition: "all 0.3s ease-in-out",
        },
        icon: res.status === 200 ? "✅" : "❌",
        duration: 4000,
      })

      if (res.status === 200) {
        setOpen(false)
      }
    } catch (error) {
      console.log(error)
      toast(translations.admin?.categories?.deleteError || "An error occurred while deleting the category", {
        style: {
          color: "#DC2626",
          backgroundColor: "#FEF2F2",
          border: "1px solid #FECACA",
        },
        icon: "❌",
      })
    } finally {
      setState((prev) => ({ ...prev, isLoading: false }))
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button
          variant="destructive"
          size="icon"
          className="h-9 w-9 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border-red-100 hover:border-red-600 transition-all duration-200"
        >
          <Trash2 className="h-4 w-4" />
          <span className="sr-only">Delete category</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl font-semibold text-purple-900 flex items-center gap-2">
            <div className="p-1 bg-red-100 rounded-md">
              <Trash2 className="h-4 w-4 text-red-600" />
            </div>
            {translations.admin?.categories?.deleteTitle || "Delete Category"}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-gray-700">
            {translations.admin?.categories?.description ||
              "This action cannot be undone. This will permanently delete the category and remove it from our servers."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="border-purple-200 text-gray-700 hover:bg-gray-100 transition-all duration-200">
            {translations.cancel || "Cancel"}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault()
              handleDelete()
            }}
            disabled={state.isLoading}
            className="bg-red-600 hover:bg-red-700 text-white font-medium transition-all duration-200"
          >
            {state.isLoading ? (
              <div className="flex items-center gap-2">
                <Loader className="h-4 w-4 animate-spin" />
                <span>{"Deleting..."}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Trash2 className="h-4 w-4" />
                <span>{translations.delete || "Delete"}</span>
              </div>
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default DeleteCategory
