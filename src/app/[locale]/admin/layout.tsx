import { Locale } from '@/i18n.config'
import getTrans from '@/lib/translation'
import React from 'react'
import AdminTabs from './_components/adminTabs'


async function AdminLayout({children,params}:{children:React.ReactNode,params:Promise<{locale:Locale}>}) {
    const locale = (await params).locale 
    const translations = await getTrans(locale)

  return (
    <>
        <AdminTabs translations={translations}  />
        {children}
    </>
  )
}

export default AdminLayout