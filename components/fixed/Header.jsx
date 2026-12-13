"use client"
import Link from 'next/link'
import React from 'react'
import { Button } from '../ui/button'
import { useRouter } from 'next/navigation'
import { Menu } from 'lucide-react'



export default function Header() {

    const linkLeft = [
        {
            id: 1,
            label: "Academics",
            src: "academic"
        },
        {
            id: 2,
            label: "Facilites",
            src: "facilites"
        }
    ]
    const rightLinks = [
        {
            id: 1,
            label: "Home",
            src: ""
        },
        {
            id: 2,
            label: "About",
            src: "about"
        },
        {
            id: 3,
            label: "Contact",
            src: "contact"
        },
        {
            id: 4,
            label: "Rulles"
        }
    ]

    const button = [
        {
            id: 1,
            label: "Admission Now",
            type: "Admission",
            status: true
        },
        {
            id: 2,
            label: "Student Login",
            type: "login",
            status: false
        },
        {
            id: 1,
            label: "Techer Login",
            type: "login",
            status: false
        },

    ]

    const router = useRouter()


    return (
        <div className='w-full flex flex-col justify-center items-center p-1 bg-white rounded-b-3xl z-10 fixed top-0'>
            <div className="notice w-full flex justify-center border-b border-primary/10 py-1 text-[10px] md:text-sm text-secondary-foreground">
                <p><Link className='text-primary' href={"/registration"}>100% </Link> Free Admission Open In Your Near CrouchCity School Branch Visit Now</p>
            </div>
            <div className="pb-6 pt-2 px-6 w-full grid grid-cols-2 md:grid-cols-3 items-center ">
                <div className="left font-bold w-full hidden lg:flex justify-start">
                    <div className="links-left flex gap-4 text-secondary-foreground">
                        {linkLeft?.map((item, index) => (
                            <Link key={index} href={item?.src}>{item.label}</Link>
                        ))}
                    </div>
                </div>
                <div className="center w-full flex justify-center">
                    <div className="brnad text-3xl font-bold ">
                        <h1 className='w-full flex items-center gap-1'>Crouch <span className='text-sm text-primary'>City</span> School</h1>
                    </div>
                </div>
                <div className="right font-bold w-full  hidden lg:flex gap-4 items-center justify-end text-center">

                    <div className="links-left flex gap-4 text-secondary-foreground">
                        {rightLinks?.map((item, index) => (
                            <Link key={index} href={"/" + item?.src}>{item.label}</Link>
                        ))}
                    </div>
                    <div className="button ">
                        {button.map((item, index) => (
                            <Button onClick={() => router.push("/registration")} key={index} className={`${item.status === true ? "visible" : "hidden"} cursor-pointer`}>{item.label}</Button>
                        ))}
                    </div>
                </div>
                <div className="menu-bt w-full flex  justify-end md:hidden">
                    <div className="icon bg-primary w-fit p-3 rounded-full cursor-pointer hover:bg-primary/80">
                        <Menu />
                    </div>
                </div>
            </div>
        </div>
    )
}
