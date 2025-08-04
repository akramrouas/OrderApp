
import { authOptions } from '@/app/server/auth';
import EditUserForm from '@/components/edit-user-form'
import { Pages, Routes, UserRole } from '@/constants/enums';
import { getCurrentLocale } from '@/lib/getCurrentLocale';
import getTrans from '@/lib/translation';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import React from 'react'

async function AdminPage() {

  const locale = await getCurrentLocale();
  const translations = await getTrans(locale);
  const session = await getServerSession(authOptions);

  if (!session) {
     redirect(`/${locale}/${Routes.AUTH}/${Pages.LOGIN}`)
  }

  if (session && session.user.role !== UserRole.ADMIN) {
    redirect(`/${locale}/${Routes.PROFILE}`)
  }
 
  return (
    <main>
      <section>
        <div className='container' >

          <EditUserForm user={session?.user} translation={translations}  />
        </div>
      </section>
    </main>
  )
}

export default AdminPage