"use client"
import { Button } from '@/components/ui/button'
import React, { useState } from 'react'
import { SalaryTableActions } from './component/SalaryTableActions'

export default function Salary() {
  const [active, setActive] = useState(1)
  const menu = [
    {
      id: 1,
      label: "This Month"
    },
    {
      id: 2,
      label: "last Month"
    },
    {
      id: 3,
      label: "Last Year"
    },
  ]
  const handelActive = (id, src) => {
    setActive(id)
  }
  const salaryData = [
    {
      employ_id: "SCH2026-008",
      full_name: "Hiren Ray",
      employment_type: "Techer",
      join_date: "2026-12-09 04:31:37",
      salary_type: "Monthly",
      ammount: "50000",
      status: true,
    },
    {
      employ_id: "SCH2026-009",
      full_name: "Sourav Ray",
      employment_type: "Techer",
      join_date: "2026-12-09 04:31:37",
      salary_type: "Monthly",
      ammount: "90000",
      status: false,
    },
    {
      employ_id: "SCH2026-009",
      full_name: "Souvik Ray",
      employment_type: "IT Support",
      join_date: "2026-12-09 04:31:37",
      salary_type: "Monthly",
      ammount: "60000",
      status: false,
    },
  ]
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
      label: "Joining Date"
    }, {
      id: 5,
      label: "Type"
    }, {
      id: 6,
      label: "Ammount"
    },
    {
      id: 7,
      label: "Status"
    },
    {
      id: 8,
      label: "Action"
    }
  ]
  const option = [
    {
      id: 1,
      label: "Paid",
    },
  ]

  return (
    <div className='w-full'>
      <div className="menu">
        {menu.map((item, index) => (
          <Button onClick={() => handelActive(item.id)} key={index} className={`px-6 cursor-pointer text-normal ${active === item.id ? "" : "bg-secondary hover:bg-primary/50"}`}>{item.icon} {item.label}</Button>
        ))}
      </div>
      <SalaryTableActions fieldList={fieldList} staffList={salaryData} option={option} />
    </div>
  )
}
