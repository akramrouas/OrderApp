"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Translations } from "@/types/translations"
import type { ValidationError } from "next/dist/compiled/amphtml-validator"
import { toast } from "sonner"
import { useActionState, useEffect } from "react"
import { addCategory } from "./_actions/category"
import { Loader, Plus } from "lucide-react"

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

function Form({ translations }: { translations: Translations }) {
  const [state, action, pending] = useActionState(addCategory, initialState)

  useEffect(() => {
    if (state.message) {
      toast(state.message, {
        className: state.status === 201 ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50",
        style: {
          color: state.status === 201 ? "#059669" : "#DC2626",
          backgroundColor: state.status === 201 ? "#F0FDF4" : "#FEF2F2",
          border: `1px solid ${state.status === 201 ? "#BBF7D0" : "#FECACA"}`,
          borderRadius: "12px",
          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
          padding: "16px 20px",
          fontSize: "14px",
          fontWeight: "500",
          transition: "all 0.3s ease-in-out",
        },
        icon: state.status === 201 ? "✅" : "❌",
        duration: 4000,
      })
    }
  }, [state.message, state.status])

  return (
    <form action={action} className="space-y-6">
      <div className="space-y-3">
        <Label htmlFor="name" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
          {translations.admin?.categories?.form?.name?.label || "Category Name"}
        </Label>

        <div className="space-y-3">
          <Input
            type="text"
            name="name"
            id="name"
            placeholder={translations.admin?.categories?.form?.name?.placeholder || "Enter category name..."}
            className="h-12 border-purple-200 focus:border-purple-800 focus:ring-purple-200 transition-all duration-200 bg-white/50"
            disabled={pending}
          />

          <Button
            type="submit"
            size="lg"
            disabled={pending}
            className="w-full h-12 bg-purple-800 hover:bg-purple-700 text-white font-medium rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {pending ? (
              <div className="flex items-center gap-2">
                <Loader className="h-4 w-4 animate-spin" />
                <span>Creating...</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                <span>{translations.create || "Create Category"}</span>
              </div>
            )}
          </Button>
        </div>

        {state.error?.name && (
          <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
            <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></div>
            <p className="text-sm text-red-700 font-medium">{state.error.name}</p>
          </div>
        )}
      </div>
    </form>
  )
}

export default Form
