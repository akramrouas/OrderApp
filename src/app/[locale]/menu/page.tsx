import { getProductsByCategory } from "../../server/db/product"
import Menu from "@/components/menu"

async function MenuPage() {
  const categories = await getProductsByCategory()
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900 py-16 md:py-24">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight">
            Notre <span className="text-amber-400 italic">Menu</span>
          </h1>
          <p className="text-xl md:text-2xl text-purple-300 max-w-2xl mx-auto leading-relaxed">
            Découvrez notre sélection raffinée de produits d'exception
          </p>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl"></div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4 space-y-20 md:space-y-32">
          {categories.map((categorie, index) => (
            <section key={categorie.id} className={`relative ${index % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
              {/* Background decoration */}
              <div className="absolute inset-0 -z-10">
                <div
                  className={`absolute ${index % 2 === 0 ? "-left-20" : "-right-20"} top-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-amber-100/30 to-purple-100/30 rounded-full blur-3xl`}
                ></div>
              </div>

              <div className="relative">
                {/* Category Header */}
                <div className="mb-12 md:mb-16">
                  <div className="inline-block">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="h-px bg-gradient-to-r from-amber-400 to-purple-400 flex-1 max-w-20"></div>
                      <span className="text-sm font-medium text-purple-500 uppercase tracking-widest">
                        Catégorie {index + 1}
                      </span>
                      <div className="h-px bg-gradient-to-l from-amber-400 to-purple-400 flex-1 max-w-20"></div>
                    </div>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-purple-900 mb-4 tracking-tight">
                      {categorie.name}
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full"></div>
                  </div>
                </div>

                {/* Products Grid */}
                <div className="relative">
                  <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-2xl shadow-purple-900/10 border border-purple-200/50 p-8 md:p-12">
                    <Menu items={categorie.products} />
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="relative py-16 bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-4 text-purple-400">
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent flex-1 max-w-32"></div>
            <span className="text-sm font-medium uppercase tracking-widest">Excellence & Tradition</span>
            <div className="h-px bg-gradient-to-l from-transparent via-amber-400 to-transparent flex-1 max-w-32"></div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default MenuPage
