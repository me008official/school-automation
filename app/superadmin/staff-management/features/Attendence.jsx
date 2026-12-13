"use client"
import { Button } from '@/components/ui/button'
import React, { useState } from 'react'
import { AttendenceTableActions } from './component/AttendenceTableActions'

export default function Attendence() {

  const [active, setActive] = useState(1)
  const menu = [
    {
      id: 1,
      label: "Today"
    },
    {
      id: 2,
      label: "last Month"
    },
    {
      id: 3,
      label: "Last Year"
    },
    {
      id: 4,
      label: "Coustom"
    }
  ]

  const handelActive = (id, src) => {
    setActive(id)
  }
  const fieldList = [
    {
      id: 1,
      label: "Employ ID"
    },
    {
      id: 2,
      label: "Employ Name"
    },
    {
      id: 3,
      label: "Employment Type "
    },
    {
      id: 4,
      label: "Joining Time"
    }, {
      id: 5,
      label: "Present"
    }, {
      id: 6,
      label: "Action"
    },
  ]


  const attendenceData = [
    {
      employ_id: "SCH2026-008",
      full_name: "Hiren Ray",
      employment_type: "Techer",
      join_time: "2026-12-09 04:31:37",
      present: true,
    },
    {
      employ_id: "SCH2026-009",
      full_name: "Bishnu Ray",
      employment_type: "Techer",
      join_time: "2026-12-09 04:31:37",
      present: false,
    },
    {
      employ_id: "SCH2026-0010",
      full_name: "Kanak Ray",
      employment_type: "IT Support",
      join_time: "2026-12-09 04:31:37",
      present: true,
    },
  ]
  const option = [
    {
      id: 1,
      label: "Present",
    },
    {
      id: 2,
      label: "Absent"
    }
  ]
  return (
    <div className='w-full'>
      <div className="menu">
        {menu.map((item, index) => (
          <Button onClick={() => handelActive(item.id)} key={index} className={`px-6 cursor-pointer text-normal ${active === item.id ? "" : "bg-secondary hover:bg-primary/50"}`}>{item.icon} {item.label}</Button>
        ))}
      </div>
      <AttendenceTableActions fieldList={fieldList} staffList={attendenceData} option={option} />
    </div>
  )
}
