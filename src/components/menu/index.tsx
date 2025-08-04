import MenuItems from "./menuItems";
import { ProductWithRelations } from "@/types/product";
import { getCurrentLocale } from "@/lib/getCurrentLocale"
import getTrans from "@/lib/translation" 

async function Menu({ items }: { items: ProductWithRelations[] }) {
  const locale = await getCurrentLocale();
  const {bestSeller}  = await getTrans(locale)

  return items.length > 0 ? (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {items.map((product) => (
        <MenuItems key={product.id} product={product} />
      ))}
    </div>
  ) : (
    <div className="flex flex-col items-center justify-center py-12">
      <svg
        className="w-16 h-16 text-gray-400 mb-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1}
          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <h3 className="text-lg font-medium text-gray-600 mb-1"> {bestSeller.noProducts} </h3>
      <p className="text-gray-500 text-sm"> {bestSeller.adjustSearch} </p>
    </div>
  );
}

export default Menu;