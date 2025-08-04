import { authOptions } from '@/app/server/auth'
import EditUserForm from '@/components/edit-user-form';
import { Routes, UserRole } from '@/constants/enums';
import { Locale } from '@/i18n.config';
import getTrans from '@/lib/translation';
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation';
import React from 'react'

async function  ProfilePage({params}:{params:Promise<{locale:Locale}>}) {
    const {locale} = await params ;
    const session = await getServerSession(authOptions);
    const translation = await getTrans(locale);
    if (session && session.user.role === UserRole.ADMIN) {
      redirect(`/${locale}/${Routes.ADMIN}`)
    }
  return (
    <main>
      <section>
        <div className='container' >
        {session?.user && (
        <EditUserForm 
          user={session.user} 
          translation={translation} 
        />
      )}        </div>
      </section>

    </main>
  )
}

export default ProfilePage