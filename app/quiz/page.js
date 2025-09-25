'use client'

import Loading from "@/component/Loading"
import Quiz from "@/component/Quiz"
import { Suspense } from "react"


 

const Page = () => {

  
  return (
    <Suspense fallback={<Loading />}>
      <Quiz />
    </Suspense>
  
  )
}

export default Page