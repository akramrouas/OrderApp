import { getCategories } from "@/app/server/db/categories"
import type { Locale } from "@/i18n.config"
import getTrans from "@/lib/translation"
import Form from "./_components/form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { FolderOpen, Plus } from "lucide-react"
import CategoryItem from "./_components/catgeoryItem"

async function CategoriesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const locale = (await params).locale
  const translations = await getTrans(locale)
  const categories = await getCategories()

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100  mt-10">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <FolderOpen className="h-6 w-6 text-purple-800" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-purple-900 mb-1 font-serif">
                {translations.admin?.categories?.title || "Categories Management"}
              </h1>
              <p className="text-lg text-gray-700">
                {translations.admin?.categories?.description || "Create and manage your content categories"}
              </p>
            </div>
          </div>
          <Separator className="bg-purple-200" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-amber-600" />
                  <CardTitle className="text-xl text-purple-900 font-serif">
                    {translations.admin?.categories?.form?.title || "Add New Category"}
                  </CardTitle>
                </div>
                <CardDescription className="text-gray-700">
                  {translations.admin?.categories?.form?.description ||
                    "Create a new category for your content organization"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form translations={translations} />
              </CardContent>
            </Card>
          </div>

          {/* Categories List Section */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl text-purple-900 font-serif">
                      {translations.admin?.categories?.list?.title || "Existing Categories"}
                    </CardTitle>
                    <CardDescription className="text-gray-700">
                      {categories.length > 0
                        ? `${categories.length} ${categories.length === 1 ? "category" : "categories"} found`
                        : "No categories created yet"}
                    </CardDescription>
                  </div>
                  <div className="px-3 py-1 bg-amber-100 rounded-full">
                    <span className="text-sm font-medium text-amber-600">{categories.length}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {categories.length > 0 ? (
                  <ul className="space-y-3">
                    {categories.map((category) => (
                      <CategoryItem key={category.id} categorie={category} translations={translations} />
                    ))}
                  </ul>
                ) : (
                  <div className="text-center py-12">
                    <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                      <FolderOpen className="h-8 w-8 text-purple-400" />
                    </div>
                    <p className="text-purple-800 text-lg font-medium mb-2">
                      {translations.noCategoriesFound || "No categories found"}
                    </p>
                    <p className="text-gray-600 text-sm">
                      Start by creating your first category using the form on the left
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}

export default CategoriesPage
