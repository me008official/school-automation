"use client"
import React from 'react'
import { Button } from './ui/button'
import { usePathname, useRouter } from 'next/navigation'

export default function Sidebar({ tabData }) {
    const pathname = usePathname()
    const cleaned = pathname.split("/")[2] 

    const router = useRouter()
    const handelActive = (src) => {
        return router.push("/superadmin/" + src)
    }


    return (
        <div className='w-full h-full '>
            <div className="main-content  flex flex-col max-w-[300px] p-4 gap-8">
                <div className="brand-logo text-2xl font-semibold">
                    <h1>Management Panel</h1>
                </div>
                <div className="main grid gap-3">
                    {tabData.map((item, index) => (
                        <div className="tabs w-full  " key={index}>
                            <Button className={`w-full cursor-pointer text-start justify-start px-4 text-md ${cleaned === item.src ? "" : "bg-transparent text-normal hover:bg-accent "}`} onClick={() => handelActive(item.src)}>{item.icon} {item.label}</Button>
                        </div>
                    ))}
                </div>


            </div>
        </div>
    )
}
