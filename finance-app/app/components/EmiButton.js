"use client";
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

const EmiButton = () => {
    const pathname = usePathname()
    const [visible, setVisible] = useState(true)

    useEffect(() => {

        if (pathname === "/Emicalculator" ) {
            setVisible(false)
        } else {
            setVisible(true)
        }
    }, [pathname])

    if (!visible) return null


    return (
        <div className="absolute left-2 ">
            {visible &&
                <button className=" fixed  water-button      
        bottom-6 right-6 
         
         p-3 py-5 px-4  shadow-2xl cursor-pointer
        z-[9999]      
        border  border-white " >

                    <Link href="/Emicalculator">
                        <div className="tracking-[1px]">EMI</div>
                        <div className="mb-3 tracking-[1px]">Calculator</div>
                    </Link>
                </button>
            }
        </div>
    )
}

export default EmiButton
