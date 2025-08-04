"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Languages } from "@/constants/enums"
import type { Translations } from "@/types/translations"
import type { Category } from "@/generated/prisma"
import { EditIcon, Loader, Save } from "lucide-react"
import type { ValidationError } from "next/dist/compiled/amphtml-validator"
import { useParams } from "next/navigation"
import { useActionState, useEffect, useState } from "react"
import { toast } from "sonner"
import { updateCategory } from "./_actions/category"

type InitialStateType = {
  message?: string
  error?: ValidationError
  status?: number | null
}

const initialState: InitialStateType = {
  message: "",
  error: {},
  status: null,
}

function EditCategory({
  translations,
  category,
}: {
  translations: Translations
  category: Category
}) {
  const { locale } = useParams()
  const [open, setOpen] = useState(false)
  const [state, action, pending] = useActionState(updateCategory.bind(null, category.id), initialState)

  useEffect(() => {
    if (state.message) {
      toast(state.message, {
        className: state.status === 200 ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50",
        style: {
          color: state.status === 200 ? "#059669" : "#DC2626",
          backgroundColor: state.status === 200 ? "#F0FDF4" : "#FEF2F2",
          border: `1px solid ${state.status === 200 ? "#BBF7D0" : "#FECACA"}`,
          borderRadius: "12px",
          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
          padding: "16px 20px",
          fontSize: "14px",
          fontWeight: "500",
          transition: "all 0.3s ease-in-out",
        },
        icon: state.status === 200 ? "✅" : "❌",
        duration: 4000,
      })

      if (state.status === 200) {
        setOpen(false)
      }
    }
  }, [state.message, state.status])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="h-9 w-9 rounded-lg border-purple-200 hover:border-purple-800 hover:bg-purple-800 hover:text-white transition-all duration-200"
        >
          <EditIcon className="h-4 w-4" />
          <span className="sr-only">Edit category</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] border-0 shadow-xl bg-white/95 backdrop-blur-sm">
        <DialogHeader>
          <DialogTitle
            className={`text-xl font-semibold text-purple-900 ${
              locale === Languages.ARABIC ? "!text-right" : "!text-left"
            }`}
          >
            <div className="flex items-center gap-2">
              <div className="p-1 bg-purple-100 rounded-md">
                <EditIcon className="h-4 w-4 text-purple-800" />
              </div>
              {translations.admin.categories.form.editName}
            </div>
          </DialogTitle>
        </DialogHeader>
        <form action={action} className="pt-4 space-y-6">
          <div className="space-y-4">
            <Label htmlFor="categoryName" className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
              {translations.admin.categories.form.name.label}
            </Label>
            <div className="relative">
              <Input
                type="text"
                id="categoryName"
                name="categoryName"
                defaultValue={category.name}
                placeholder={translations.admin.categories.form.name.placeholder}
                className="h-11 border-purple-200 focus:border-purple-800 focus:ring-purple-200 transition-all duration-200 bg-white/80"
                disabled={pending}
              />
              {state.error?.categoryName && (
                <div className="flex items-center gap-2 p-2 mt-2 bg-red-50 border border-red-200 rounded-lg animate-in fade-in slide-in-from-top-1 duration-200">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0"></div>
                  <p className="text-xs text-red-700 font-medium">{state.error?.categoryName}</p>
                </div>
              )}
            </div>
          </div>
          <DialogFooter className="pt-2">
            <Button
              type="submit"
              disabled={pending}
              className="bg-purple-800 hover:bg-purple-700 text-white font-medium rounded-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-70"
            >
              {pending ? (
                <div className="flex items-center gap-2">
                  <Loader className="h-4 w-4 animate-spin" />
                  <span>Saving...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  <span>{translations.save}</span>
                </div>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default EditCategory
