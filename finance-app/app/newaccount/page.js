"use client";
import React from 'react'
import { useState } from 'react'
import { Auth } from '../config/firebase'
import { createUserWithEmailAndPassword } from "firebase/auth"
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const page = () => {
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const router = useRouter()

  const signIn = async () => {
    try {
      await createUserWithEmailAndPassword(Auth, email, password)
      router.push("/dashboard")
    } catch (err) {
      alert(err.message)
      setemail("")
      setpassword("")
    }
  }


  return (
    <div className="w-[90vw] mx-auto mt-10">
      <div className="bg-black text-white rounded-4xl 
                      sticky top-[80px] h-[calc(100vh-120px)] 
                      overflow-y-auto p-4 custom-scrollbar">
        <div className='lg:w-[500px] flex flex-col items-center w-[60vw] border-2 border-white h-[70vh] mx-auto mt-[40px] rounded-2xl'>
          <h1 className='text-center mt-[10px] sm:text-[20px]'>SignUp here</h1>
          <input type="text" className='lg:w-[400px] w-[40vw] mt-[10px] p-2 pr-5 rounded-2xl border border-white  mx-auto' placeholder='Enter Email:' onChange={(e) => setemail(e.target.value)} value={email} />
          <input className='lg:w-[400px] w-[40vw] mt-[15px] p-2 pr-5 rounded-2xl border border-white   mx-auto' placeholder='Enter Password:' type='password' onChange={(e) => setpassword(e.target.value)} value={password} />
          <button onClick={signIn} className='lg:w-[400px] login cursor-pointer rounded-2xl border border-white bg-red-700 text-white p-2 w-[40vw] mt-[15px] md:text-[20px]'>SignUp</button>
        </div>
      </div>
    </div>
  )
}

export default page
