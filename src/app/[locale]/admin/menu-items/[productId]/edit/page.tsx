import { getCategories } from '@/app/server/db/categories';
import { getProduct, getProducts } from '@/app/server/db/product';
import { Pages, Routes } from '@/constants/enums';
import { Locale } from '@/i18n.config';
import getTrans from '@/lib/translation';
import { redirect } from 'next/navigation';
import React from 'react'
import Form from '../../_components/form';

export async function generateStaticParams() {
    const products = await getProducts();
  
    return products.map((product) => ({ productId: product.id }));
}

async function EditProductPage({
    params,
  }: {
    params: Promise<{ locale: Locale; productId: string }>;
  }) {
    const { productId, locale } = await params;
    const translation = await getTrans(locale);
    const product = await getProduct(productId);
    const categories = await getCategories();

    if (!product) {
        redirect(`/${locale}/${Routes.ADMIN}/${Pages.MENU_ITEMS}`);
      }
      return (
        <main>
          <section>
            <div className="container">
              <Form
                categories={categories}
                translation={translation}
                product={product}
              />
            </div>
          </section>
        </main>
      );
    }


export default EditProductPage;