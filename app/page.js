'use client'
import { useState } from "react";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { setUser } from "@/redux/slices/userSlice";

export default function Home() {
  const [name, setName] = useState('')
  const dispatch = useDispatch()
  return (
    <div className="">
      <h1 className=' text-[#030027] text-[28px] mt-[50px] text-center'> Join The Trivia Fun! </h1>
        <div className='w-[95vw] mt-[80px] h-[40vh] mx-[auto] bg-[white] text-black rounded-lg'>
           <p className=' text-[20px] overflow-hidden  text-center p-3 bg-[#073B3A] text-white rounded-t-lg'>welcome!</p>
            <div className='flex flex-col justify-center items-center gap-[20px] h-[30vh]'>
              <h1 className="text-center">Welcome to a world where you can test your knowledge</h1>
              <input value={name} onChange={(e)=>setName(e.target.value)} type="text" placeholder="Enter your name" className="border-2 border-black rounded-lg focus:outline-none p-2" />
               { name && <span onClick= {() => dispatch(setUser(name))} className='text-[25px] text-[#030027] hover:text-[30px]'><Link href={'/mode'}>Start</Link></span>}
            </div>
        </div>
    </div>
  );
}
