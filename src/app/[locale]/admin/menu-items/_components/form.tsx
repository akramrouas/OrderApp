"use client"

import type React from "react"

import FormFields from "@/components/form-fields/form-Fields"
import { Button } from "@/components/ui/button"
import { Pages, Routes } from "@/constants/enums"
import useFormFields from "@/hooks/useFormFieds"
import type { Translations } from "@/types/translations"
import { CameraIcon, Loader2, Trash2, Save, Plus } from "lucide-react"
import Image from "next/image"
import { useActionState, useState, useEffect } from "react"
import SelectCategory from "./selectCategory"
import type { Category, Extra, Size } from "@/generated/prisma"
import ItemOptions, { ItemOptionsKeys } from "./ItemOptions"
import { toast } from "sonner"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Link from "next/link"
import { useParams } from "next/navigation"
import type { ValidationErrors } from "@/validation/auth"
import { addProduct, deleteProduct, updateProduct } from "../_actions/product"
import type { ProductWithRelations } from "@/types/product"

const initialState: {
  message?: string
  error?: ValidationErrors
  status?: number | null
  formData?: FormData | null
} = {
  message: "",
  error: {},
  status: null,
  formData: null,
}

function Form({
  product,
  translation,
  categories,
}: { translation: Translations; categories: Category[]; product?: ProductWithRelations }) {
  const [selectedImage, setSelectedImage] = useState(product ? product.image : "")
  const [categoryId, setCategoryId] = useState(product ? product.categoryId : categories[0].id)
  const [sizes, setSizes] = useState<Partial<Size>[]>(product ? product.sizes : [])
  const [extras, setExtras] = useState<Partial<Extra>[]>(product ? product.extras : [])
  const [state, action, pending] = useActionState(
    product
      ? updateProduct.bind(null, {
          productId: product.id,
          options: { sizes, extras },
        })
      : addProduct.bind(null, { categoryId, options: { sizes, extras } }),
    initialState,
  )
  const { getFormFields } = useFormFields({ slug: `${Routes.ADMIN}/${Pages.MENU_ITEMS}`, translation })
  const form = getFormFields()

  const formData = new FormData()
  Object.entries(product ?? {}).forEach(([key, value]) => {
    if (value !== null && value !== undefined && key !== "image") {
      formData.append(key, value.toString())
    }
  })

  useEffect(() => {
    if (state.status && state.message && !pending) {
      toast(state.message, {
        className: state.status === 201 || state.status === 200 ? "text-emerald-600" : "text-red-600",
        style: {
          color: state.status === 201 || state.status === 200 ? "#059669" : "#DC2626",
          backgroundColor: "#ffffff",
          border: `2px solid ${state.status === 201 || state.status === 200 ? "#10B981" : "#EF4444"}`,
          borderRadius: "12px",
          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)",
          padding: "20px",
          fontSize: "16px",
          fontWeight: "600",
          transition: "all 0.3s ease-in-out",
        },
        icon: state.status === 201 || state.status === 200 ? "✅" : "❌",
      })
    }
  }, [pending, state.message, state.status])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-200/60 overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 px-8 py-6">
            <h1 className="text-3xl font-bold text-white">
              {product ? translation.edit || "Edit Product" : translation.create || "Create Product"}
            </h1>
            <p className="text-indigo-100 mt-2">
              {product ? "Update your product details" : "Add a new product to your menu"}
            </p>
          </div>

          <form className="p-8" action={action}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Image Upload Section */}
              <div className="lg:col-span-1">
                <div className="sticky top-8">
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">Product Image</h3>
                  <UploadImage selectedImage={selectedImage} setSelectedImage={setSelectedImage} />
                  {state?.error?.image && (
                    <p className="text-sm text-red-600 text-center mt-4 font-medium bg-red-50 p-3 rounded-lg border border-red-200">
                      {state.error?.image}
                    </p>
                  )}
                </div>
              </div>

              {/* Form Fields Section */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                  <h3 className="text-xl font-semibold text-slate-800 mb-6">Product Details</h3>
                  <div className="space-y-4">
                    {form.map((field) => {
                      const fieldValue = state.formData?.get(field.name) ?? formData.get(field.name)
                      return (
                        <FormFields
                          {...field}
                          key={field.name}
                          defaultValue={fieldValue as string}
                          error={state.error}
                        />
                      )
                    })}
                    <SelectCategory
                      categoryId={categoryId}
                      translation={translation}
                      setCategoryId={setCategoryId}
                      categories={categories}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <AddSize sizes={sizes} setSizes={setSizes} translations={translation} />
                  <AddExtras extras={extras} setExtras={setExtras} translations={translation} />
                </div>

                <FormActions product={product} translation={translation} pending={pending} />
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export const UploadImage = ({
  selectedImage,
  setSelectedImage,
}: {
  selectedImage: string
  setSelectedImage: React.Dispatch<React.SetStateAction<string>>
}) => {
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setSelectedImage(url)
    }
  }

  return (
    <div className="group relative w-64 h-64 mx-auto">
      <div className="w-full h-full rounded-3xl overflow-hidden border-4 border-slate-200 shadow-xl bg-gradient-to-br from-slate-100 to-slate-200">
        {selectedImage ? (
          <Image
            src={selectedImage || "/placeholder.svg"}
            alt="Product Image"
            width={256}
            height={256}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
            <div className="text-center">
              <CameraIcon className="w-16 h-16 text-slate-400 mx-auto mb-3" />
              <p className="text-slate-500 font-medium">Upload Image</p>
            </div>
          </div>
        )}

        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center transition-all duration-300 ${
            selectedImage ? "opacity-0 group-hover:opacity-100" : "opacity-100"
          }`}
        >
          <input
            type="file"
            accept="image/*"
            className="hidden"
            id="image-upload"
            onChange={handleImageChange}
            name="image"
          />
          <label
            htmlFor="image-upload"
            className="bg-white hover:bg-slate-50 rounded-full w-16 h-16 flex items-center justify-center cursor-pointer shadow-lg transition-all duration-300 hover:scale-110 border-2 border-slate-200"
          >
            <CameraIcon className="w-8 h-8 text-slate-600" />
          </label>
        </div>
      </div>
    </div>
  )
}

const FormActions = ({
  product,
  translation,
  pending,
}: { product?: ProductWithRelations; translation: Translations; pending: boolean }) => {
  const { locale } = useParams()
  const [state, setState] = useState<{
    pending: boolean
    status: null | number
    message: string
  }>({
    pending: false,
    status: null,
    message: "",
  })

  const handleDelete = async (id: string) => {
    try {
      setState((prev) => ({ ...prev, pending: true }))
      const res = await deleteProduct(id)
      setState((prev) => ({ ...prev, status: res.status, message: res.message }))
    } catch (error) {
      console.log(error)
    } finally {
      setState((prev) => ({ ...prev, pending: false }))
    }
  }

  useEffect(() => {
    if (state.status && state.message && !pending) {
      toast(state.message, {
        className: state.status === 200 ? "text-emerald-600" : "text-red-600",
        style: {
          color: state.status === 200 ? "#059669" : "#DC2626",
          backgroundColor: "#ffffff",
          border: `2px solid ${state.status === 200 ? "#10B981" : "#EF4444"}`,
          borderRadius: "12px",
          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)",
          padding: "20px",
          fontSize: "16px",
          fontWeight: "600",
          transition: "all 0.3s ease-in-out",
        },
        icon: state.status === 200 ? "✅" : "❌",
      })
    }
  }, [pending, state.message, state.status])

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
      <div className="flex flex-wrap gap-4 justify-end">
        <Link
          href={`/${Routes.ADMIN}/${Pages.MENU_ITEMS}`}
          className="px-6 py-3 text-slate-600 hover:text-slate-800 font-medium transition-colors duration-200 hover:bg-slate-50 rounded-xl"
        >
          {translation.cancel}
        </Link>

        {product && (
          <Button
            type="button"
            variant="outline"
            disabled={state.pending}
            onClick={() => handleDelete(product.id)}
            className="px-6 py-3 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 hover:text-red-700 rounded-xl font-medium transition-all duration-200 shadow-sm"
          >
            {state.pending ? (
              <Loader2 className="animate-spin h-5 w-5" />
            ) : (
              <>
                <Trash2 className="w-4 h-4 mr-2" />
                {translation.delete}
              </>
            )}
          </Button>
        )}

        <Button
          type="submit"
          disabled={pending}
          className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
        >
          {pending ? (
            <Loader2 className="animate-spin h-5 w-5" />
          ) : (
            <>
              {product ? (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {translation.save}
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" />
                  {translation.create}
                </>
              )}
            </>
          )}
        </Button>
      </div>
    </div>
  )
}

const AddSize = ({
  sizes,
  setSizes,
  translations,
}: {
  sizes: Partial<Size>[]
  setSizes: React.Dispatch<React.SetStateAction<Partial<Size>[]>>
  translations: Translations
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="sizes" className="border-none">
          <AccordionTrigger className="px-6 py-4 text-slate-800 text-lg font-semibold hover:no-underline hover:bg-slate-50 transition-colors duration-200">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></div>
              {translations.sizes}
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6">
            <div className="border-t border-slate-100 pt-4">
              <ItemOptions
                state={sizes}
                setState={setSizes}
                translations={translations}
                optionKey={ItemOptionsKeys.SIZES}
              />
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

const AddExtras = ({
  extras,
  setExtras,
  translations,
}: {
  extras: Partial<Extra>[]
  setExtras: React.Dispatch<React.SetStateAction<Partial<Extra>[]>>
  translations: Translations
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="extras" className="border-none">
          <AccordionTrigger className="px-6 py-4 text-slate-800 text-lg font-semibold hover:no-underline hover:bg-slate-50 transition-colors duration-200">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
              {translations.extrasIngredients}
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6">
            <div className="border-t border-slate-100 pt-4">
              <ItemOptions
                state={extras}
                optionKey={ItemOptionsKeys.EXTRAS}
                setState={setExtras}
                translations={translations}
              />
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

export default Form
