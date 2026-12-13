"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import axios from 'axios'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'

export default function page() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [active, setActive] = useState("student")
    const tab = [
        {
            id: 1,
            label: "Student",
            src: "student"
        },
        {
            id: 2,
            label: "Techer",
            src: "teacher"
        },
        {
            id: 1,
            label: "Admin",
            src: "admin"
        }
    ]


    const router = useRouter()
    const searchParams = useSearchParams();
    const tabValue = searchParams.get('loginType');
    const cleanTab = tabValue ? tabValue.replace(/"/g, '') : '';

    useEffect(() => {
        if (cleanTab === "") {
            alert("Please Revisit with login wuery")
            return router.push("/")
        }
        const findSrc = tab.find((item) => item.src === cleanTab)
        // console.log(findSrc)
        if (!findSrc) {
            alert("Please Revisit with login wuery")
            return router.push("/")
        }
        setActive(findSrc.src)
    }, [cleanTab])

    const handelCallApi = async () => {
        const res = await axios.post('/api/v1/auth/login', { loginType:active, email, password })
        if (!res.status === 200) {
            return alert(res.data.message || "Your Request not proccesed")
        }
        return router.push(res.data.route)
    }

    return (
        <div className='w-full h-screen flex justify-center items-center '>
            <div className='w-full max-w-[500px] grid  gap-8 border shadow-md p-8 rounded-md'>
                <div className='top '>
                    <h2 className='text-4xl font-bold'>Hii User</h2>
                </div>
                <div className='another-method w-full justify-center flex gap-6'>
                    {tab.map((item, index) => (
                        <Link key={index} className={`${item.src === active ? "bg-primary" : "bg-secondary"} text-sm items-center flex py-3 px-6 rounded-full`} href={"?loginType=" + item.src}>{item.label}</Link>

                    ))}
                </div>
                <div className='input-sectin grid gap-2'>
                    <Label >Enter Your Email</Label>
                    <Input value={email} onChange={(e) => setEmail(e.target.value)} type={"text"} />
                    <Label >Enter Your Password</Label>
                    <Input value={password} onChange={(e) => setPassword(e.target.value)} type={"password"} />
                </div>
                <div className='bottom w-full flex justify-center gap-6'>
                    <Button variant='outline' className={" p-6 rounded-full cursor-pointer"}>Back</Button>
                    <Button onClick={(e) => handelCallApi()} className={"p-6 rounded-full text-normal  cursor-pointer"}>Next</Button>
                </div>
            </div>
        </div>
    )
}
