'use client'
import React, { useState } from 'react'
import { Bell, Mails } from 'lucide-react'
import Image from 'next/image'
import {
    Avatar,
    AvatarBadge,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"
export default function HeaderProfile() {

    const headerMenu = [
        {
            id: 1,
            label: 'Notification',
            src: "notification",
            icon: <Bell />,
            notify: 1
        },
        {
            id: 2,
            label: 'Message',
            src: "message",
            icon: <Mails />,
            notify: 0
        },
        {
            id: 1,
            label: 'Notification',
            src: "notification",
            icon: <Bell />,
            notify: 1
        },
    ]
    const userData = { uuid: "827388weghf94y43", username: "@hirenray", profile_image: "/usr.jpg" }
    const [active, setActive] = useState()
    const handelActive = (id) => {
        setActive(id)
    }
    return (
        <div className='w-fit gap-2 flex items-center justify-between px-1.5 bg-white rounded-full '>
            {headerMenu.map((item, index) => (
                <div key={index} className="notify relative bg-secondary p-3 rounded-full">
                    {item.icon}

                    {item.notify > 0 && (
                        <span className="absolute top-1 right-1  w-4 h-4 p-1 text-white  rounded-full bg-red-500 flex items-center justify-center text-[8px]">{item.notify}</span>
                    )}
                </div>
            ))}
            <div className="profile flex items-center gap-2  bg-secondary p-2 rounded-full">
                <Avatar >
                    <AvatarImage src={userData.profile_image} alt={userData.username} />
                    <AvatarFallback>CN</AvatarFallback>
                    <AvatarBadge className="bg-green-600 dark:bg-green-800" />
                </Avatar>
                <div className="name">
                    {userData.username}
                </div>
            </div>

        </div>
    )
}
