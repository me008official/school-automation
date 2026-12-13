"use client"
import React, { useState } from 'react'
import { Briefcase, NotebookText, Podium, UserRoundPlus,Mail, Search } from "lucide-react"
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'


import { Input } from '@/components/ui/input'
import All from './features/All'
import AcademicForm from './features/component/AcademicForm'


export default function page() {
    const router = useRouter()
    const [active, setActive] = useState(1)
    const menu = [
        {
            id: 1,
            label: "All",
            src: "all",
            icon: <Briefcase />,
        },
        {
            id: 2,
            label: "Create",
            src: "create",
            icon: <NotebookText />,
        },
    ]
    const handelActive = (id, src) => {
        setActive(id)
    }
    return (
        <div className='w-full grid gap-4 p-4'>
            <div className='menu w-full flex justify-between gap-4'>
                {menu.map((item, index) => (
                    <Button onClick={() => handelActive(item.id, item.src)} key={index} className={`px-6 cursor-pointer text-normal ${active === item.id ? "" : "bg-secondary hover:bg-primary/50"}`}>{item.icon} {item.label}</Button>
                ))}
                <div className="relative w-full">
                    <Input
                        placeholder="Enter Your Query..."
                        className="pl-10"
                    />
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                </div>
            </div>
            <div className='main-content w-full grid  rounded-2xl'>
                {active ===1 && (<All/>)}
                {active ===2 && (<AcademicForm/>)}
            </div>
        </div>
    )
}
