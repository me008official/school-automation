import React from 'react'
import { StaffTable } from './component/StaffTable'

export default function All() {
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
      label: "Phone No"
    },
    {
      id: 5,
      label: "Exprience"
    },
    {
      id: 6,
      label: "Sallery"
    },
    {
      id: 7,
      label: "Joining Date"
    }, {
      id: 8,
      label: "Action"
    },
  ]

  const staffList = [
    {
      employ_id: "SCH2026-008",
      full_name: "Hiren Ray",
      employment_type: "Techer",
      phone_no: "+91 1234567890",
      exprience_years: "5Year",
      sallery: 50000,
      joining_date: "2026-12-09 04:31:37",
    },
    {
      employ_id: "SCH2026-009",
      full_name: "Bishnu Ray",
      employment_type: "Techer",
      phone_no: "+91 1234567890",
      exprience_years: "6Year",
      sallery: 50000,
      joining_date: "2026-12-09 04:31:37"
    },
    {
      employ_id: "SCH2026-0010",
      full_name: "Kanak Ray",
      employment_type: "IT Support",
      phone_no: "+91 1234567890",
      exprience_years: "5Year",
      sallery: 50000,
      joining_date: "2026-12-09 04:31:37",
    },
  ]
  const option = [
    {
      id: 1,
      label: "Edit",
    },
    {
      id: 2,
      label: "Promote"
    },
    {
      id: 3,
      label: "Suspande"
    },
    {
      id: 4,
      label: "Delete"
    }
  ]
  return (
    <div className='w-full'>
      <StaffTable fieldList={fieldList} staffList={staffList} option={option} />
    </div>
  )
}
