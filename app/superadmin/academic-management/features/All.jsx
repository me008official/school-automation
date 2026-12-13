"use client"
import React, { useEffect, useState } from 'react'
import { AllTableAction } from './component/AllTableAction'
import axios from 'axios'
import { toast } from 'sonner'

export default function All() {
  const fieldList = [
    { id: 1, label: "ID" }, { id: 2, label: "Code" }, { id: 3, label: "Year" }, { id: 4, label: "Start" }, { id: 5, label: "End" }, { id: 6, label: "Status" }
  ]
  const [academicList, setAcademiclist] = useState([])

  const option = [
    {
      id: 1,
      label: "Edit",
    },
    {
      id: 2,
      label: "Delete"
    }
  ]


  useEffect(() => {
    const handelAPICalGETAcademic = async () => {
      const res = await axios.get("/api/v2/superadmin/academic")
      if (!res.status === 200) {
        setAcademiclist([])
        return toast.error("Server error Please try again")
      }
      setAcademiclist(
        Array.isArray(res.data.result)
          ? res.data.result
          : res.data.result
            ? [res.data.result]
            : []
      )
    }
    handelAPICalGETAcademic()
  }, [])
  return (
    <div>
      <AllTableAction fieldList={fieldList} option={option} academicList={academicList} />
    </div>
  )
}
