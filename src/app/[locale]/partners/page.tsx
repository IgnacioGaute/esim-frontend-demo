"use client"

import React, { Suspense } from "react"
import PartnersPage from "~/components/PartnersPage"

const Page: React.FC<any> = ({ params: { locale } }) => {
  return (
    <Suspense>
      <PartnersPage />
    </Suspense>
  )
}

export default Page