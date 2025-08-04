import { authOptions } from '@/app/server/auth';
import { Pages, Routes, UserRole } from '@/constants/enums';
import { Locale } from '@/i18n.config';
import getTrans from '@/lib/translation';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import React from 'react'
import Form from '../_components/form';
import { getCategories } from '@/app/server/db/categories';

async function NewProductPage({params}:{params:Promise<{locale:Locale}>}) {

    const {locale} = await params ;
    const session = await getServerSession(authOptions);
    const translation = await getTrans(locale);
    const categories = await getCategories();
    if (!categories || categories.length === 0) {
        redirect(`/${locale}/${Routes.ADMIN}/${Pages.CATEGORIES}`)
    }
    if (session && session.user.role !== UserRole.ADMIN) {
        redirect(`/${locale}/${Routes.PROFILE}`)
      }
      

  return (
    <main>
        <section>
            <div className="container">
                <Form  translation={translation} categories={categories}  />
            </div>
        </section>
    </main>
  )
}

export default NewProductPage