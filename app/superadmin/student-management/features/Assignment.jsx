"use client"
import React, { useState } from 'react'
import AssignmentForm from './component/AssignmentForm'
import { AssignmentTable } from './component/AssignmentTable'
import { Backpack, PersonHeight, } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Assignment() {
  const [active, setActive] = useState(1)
  const menu = [
    {
      id: 1,
      label: "All",
      src: "all",
      icon: <PersonHeight />,
    },
    {
      id: 2,
      label: "Create",
      src: "create",
      icon: <Backpack />,
    },
  ]
  const assignment = [
    {
      assigment_id: 1,
      assignment_title: "Math Practice ",
      assignment_description: " this is for your mathametical problem solving test",
      assignment_type: "Assignment",
      subject: "Math",
      class: "10th",
      section: "A",
      assign_date: "2026-12-09 04:31:37",
      sumisstion_date: "2026-12-09 04:31:37"
    }
  ]
  const fieldlist = [
    { id: 1, label: "ID" }, { id: 2, label: "Title" }, { id: 3, label: "decription" }, { id: 4, label: "type" }, { id: 5, label: "Subject" }, { id: 6, label: "Class" }, { id: 7, label: "Section" }, { id: 8, label: "Assign Date" }, { id: 9, label: "Submition Date" }
  ]
  const option = [
    { id: 1, label: "Edit" }, { id: 2, label: "Delete" }
  ]

  const handelActive = (id, src) => {
    setActive(id)
  }
  return (
    <div className='w-full grid gap-4'>
      <div className="menu border-b border-black/10 w-full flex py-1 sticky top-16 bg-white">
        {menu.map((item, index) => (
          <Button onClick={() => handelActive(item.id, item.src)} key={index} className={`px-6 cursor-pointer text-normal ${active === item.id ? "" : "bg-secondary hover:bg-primary/50"}`}>{item.icon} {item.label}</Button>
        ))}
      </div>
      <div className="form w-full flex ">
        {active === 2 && (<AssignmentForm />)}
        {active === 1 && (<AssignmentTable fieldlist={fieldlist} option={option} assignment={assignment} />)}

      </div>
    </div>
  )
}
