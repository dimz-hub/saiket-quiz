import Link from 'next/link'
import React from 'react'

const Page = () => {
  return (
    <div>
        <div  className='h-[100vh] flex flex-col overflow-auto pt-[10px]'>
             <h1 className=' text-[#030027] text-[28px] mt-[40px] text-center'> Join The Trivia Fun! </h1>
              <div className='w-[95vw] mt-[40px]  h-[50vh] mx-[auto] bg-[white] text-black rounded-lg'>
              <p className=' text-[20px] overflow-hidden  text-center p-3 bg-[#073B3A] text-white rounded-t-lg'>Choose a difficulty</p>
              <div className = 'flex flex-col justify-center items-center gap-[20px] h-[40vh]'>
                <span className='text-[25px] text-[#030027] hover:text-[30px]'><Link href={'/quiz?mode=easy&color=#073B3A'} >Easy</Link></span>
                <span className='text-[25px] text-[#030027] hover:text-[30px]'><Link href={'/quiz?mode=medium&color=#F79D5C'} >Medium</Link></span>
                <span className='text-[25px] text-[#030027] hover:text-[30px]'> <Link href={'/quiz?mode=hard&color=#A20021'} >Hard</Link></span>
                </div>
        </div>
        </div>
    </div>
  )
}

export default Page