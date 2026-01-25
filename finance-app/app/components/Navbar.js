'use client';
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Auth } from '../config/firebase'
import { onAuthStateChanged, signOut } from "firebase/auth"
import Image from 'next/image';

const Navbar = () => {
  const pathname = usePathname()
  const [user, setUser] = useState(null)
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(Auth, (currentUser) => {
      setUser(currentUser)
    })
    return () => unsubscribe()
  }, [])

  const handleLogout = async () => {
    const out = window.confirm("Confirm to Logout?")
    if (out) {
      await signOut(Auth)
      router.replace("/")
    }
  }

  return (
    <nav className="
      bg-black
      w-[90vw]
      mx-auto
      mt-4 sm:mt-6 lg:mt-8
      rounded-2xl sm:rounded-full
      px-2 sm:px-6
      py-2 sm:py-3
      flex items-center
      sticky top-4 sm:top-8
      z-50
      overflow-hidden
    ">
      {/* Logo */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <Image
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKD3t5fhBuyUWgDPYVAkiudH7KPxDlrje7_Q&s"
          alt="Budget_Manager"
          className="h-5 sm:h-7 lg:h-8"
          width={38}
          height={20}
        />
        <h3 className="hidden md:block text-white font-bold text-xs sm:text-base lg:text-lg">
          BUDGET-IQ
        </h3>
      </div>

      {/* Links */}
      <ul className="
        ml-auto
        flex items-center
        gap-1 sm:gap-3 lg:gap-7
        text-white
        font-semibold
        text-[10px] sm:text-sm lg:text-base
        whitespace-nowrap
      ">
        <li>
          <Link href="/" className={pathname === "/" ? "text-red-500" : "hover:text-red-400 transition"}>
            Home
          </Link>
        </li>

        <li>
          <Link href="/Login" className={pathname === "/Login" ? "text-red-500" : "hover:text-red-400 transition"}>
            Login
          </Link>
        </li>

        {user && (
          <li>
            <Link href="/dashboard" className={pathname === "/dashboard" ? "text-red-500" : "hover:text-red-400 transition"}>
              Dashboard
            </Link>
          </li>
        )}

        <li>
          <Link href="/Contact" className={pathname === "/Contact" ? "text-red-500" : "hover:text-red-400 transition"}>
            Contact
          </Link>
        </li>

        {user && (
          <li className="flex-shrink-0">
            <button
              onClick={handleLogout}
              className="
                bg-red-600
                px-1.5 sm:px-4
                py-[2px] sm:py-1
                rounded-full
                text-[9px] sm:text-sm
                font-bold
                hover:bg-red-700
                transition
              "
            >
              Logout
            </button>
          </li>
        )}
      </ul>
    </nav>
  )
}

export default Navbar
