'use client'

import Link from 'next/link'
import React, {useEffect} from 'react'
import { useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import Loading from '@/component/Loading'

const Page = () => {
    
    const router = useRouter()
    
    const user = useSelector((state) => state.users)
    const score = user.score

    useEffect(() => {
      if(!score) {
        router.replace('/')
      }
    }, [score,router])
    
    let message = ''
    if(score <= 2) {
        message = `come on ${user.user}, you can do better `
    } else if(score<=4) {
        message = `hmmm ${user.user}, you are a smart individual  `
    } else{
        message =` ${user.user}, you are the chosen one `
    }
     
     

   
 
  return (
    <>
    {score ? 
    <div>
        <div className='h-[80vh] flex  items-center'>
            <div className='w-[95vw] h-[50vh] mx-[auto] bg-[white] text-black rounded-lg'>
                <div className={` text-[20px] overflow-hidden flex items-center justify-center gap-[5px]  text-center p-3 bg-[#073B3A] text-white rounded-t-lg`}>end of quiz</div>
                <span className='flex justify-center text-center items-center pt-[20px]'>{message}</span>
                <div className='flex flex-col justify-center items-center gap-[20px] h-[30vh]'>
                    <div>
                        <span className='text-[30px] text-[#030027] hover:text-[35px]'>Score: {user.score}/5</span>
                    </div>
                    <span className='text-[25px] text-[#030027] hover:text-[30px]'><Link href={'/mode'}>Play Again</Link></span>
                    <span className='text-[25px] text-[#030027] hover:text-[30px]'><Link href={'/'}>Home</Link></span>
                </div>
            </div>
        </div>
    </div>
    : <Loading />
}
    </>
  )
}

export default Page