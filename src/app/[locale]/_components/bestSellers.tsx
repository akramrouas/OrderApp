import MainHeading from "../../../components/main-heading/index"
import Menu from "../../../components/menu/index"
import { getBestSellers } from "../../server/db/product"
import { getCurrentLocale } from "@/lib/getCurrentLocale"
import getTrans from "../../../lib/translation" 


export default async function BestSellers() {
  const locale = await getCurrentLocale();
  const {bestSeller}  = await getTrans(locale)
 
  const bestSellers = await getBestSellers();
  return (
    <section className="py-16 bg-gradient-to-b from-amber-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <MainHeading title={bestSeller.subtitle} substitle={bestSeller.title} />
          <div className="w-24 h-1 bg-amber-500 mx-auto mt-6"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            {bestSeller.title}
          </p>
        </div>

        <Menu items={bestSellers} />

        <div className="text-center mt-12">
          <button className="inline-flex items-center justify-center bg-amber-500 hover:bg-amber-600 text-white font-medium py-3 px-8 rounded-full shadow-md transition-all duration-300">
           {bestSeller.viewAllMenu}
          </button>
        </div>
      </div>
    </section>
  )
}