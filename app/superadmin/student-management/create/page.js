"use client"
import { Button } from '@/components/ui/button'

import { Book, Calendar, PersonHeight, Shapes } from 'lucide-react'
import React, { useState } from 'react'
import { Tablelist } from './ui/Tablelist'
import Semester from './component/Semester'

export default function page() {
  const [active, setActive] = useState(1)
  const menu = [
    {
      id: 1,
      label: "Semester",
      src: "semester",
      icon: <Calendar />,
    },
    {
      id: 2,
      label: "Class",
      src: "class",
      icon: <Shapes />,
    },
    {
      id: 3,
      label: "Subject",
      src: "subject",
      icon: <Book />,
    },

  ]
  const handelActive = (id, src) => {
    setActive(id)
  }

  return (
    <div>
      <div className='w-full grid gap-4 '>
        <div className='grid gap-4 sticky top-0 bg-white p-4 rounded-2xl'>
          <div className='menu w-full flex justify-start gap-4 '>
            {menu.map((item, index) => (
              <Button onClick={() => handelActive(item.id, item.src)} key={index} className={`px-6 cursor-pointer text-normal ${active === item.id ? "" : "bg-secondary hover:bg-primary/50"}`}>{item.icon} {item.label}</Button>
            ))}
          </div>
          <div className='grid  gap-6'>
            <Semester/>
          </div>
        </div>
      </div>

    </div>
  )
}
