"use client";
import React, { useState } from 'react'
import { Auth, googleprovider } from '../config/firebase'
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth"
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image';

const Page = () => {
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const router = useRouter()

  console.log(Auth?.currentUser?.email)

  const Login = async () => {
    try {
      await signInWithEmailAndPassword(Auth, email, password)
      router.push("/dashboard")
    } catch (err) {
      alert(err.message)
      setemail("")
      setpassword("")
    }
  }

  const google = async () => {
    try {
      await signInWithPopup(Auth, googleprovider)
      router.push("/dashboard")
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="w-[90vw] mx-auto mt-10">
      <div className="bg-black text-white rounded-4xl 
                      sticky top-[80px] h-[calc(100vh-120px)] 
                      overflow-y-auto p-4 custom-scrollbar">
        <div className='flex flex-col lg:w-[500px] items-center w-[60vw] border-2 border-white h-[70vh] mx-auto mt-[40px] rounded-2xl'>
          <h1 className='text-center mt-[10px] sm:text-[20px]'>Login here</h1>
          <input type="text" className='lg:w-[400px] w-[40vw] mt-[10px] p-2 pr-5 rounded-2xl border border-white  mx-auto' placeholder='Email:' onChange={(e) => setemail(e.target.value)} value={email} />
          <input className='lg:w-[400px] w-[40vw] mt-[15px] p-2 pr-5 rounded-2xl border border-white   mx-auto' placeholder='Password:' type='password' onChange={(e) => setpassword(e.target.value)} value={password} />
          <button onClick={Login} className='lg:w-[400px] login cursor-pointer rounded-2xl border border-white bg-red-700 text-white p-2 w-[40vw] mt-[15px] md:text-[20px]'>Login</button>
          <Link href="/newaccount">
            <p className='text-[8px] mt-[3px] sm:text-[15px] md:text-[17px]'>Don&apos;t have an account, create one</p>
          </Link>
          <button onClick={google} className='lg:w-[400px] login border border-white cursor-pointer p-2 flex flex-row text-[15px] w-[40vw] text-black bg-white rounded-2xl mt-[10px]'><Image width={25} height={25} alt='login' className='rounded-2xl w-[25px] mx-auto' src="/google.png"/></button>

        </div>
      </div>
    </div>
  )
}

export default Page
