"use client"
import React, { useState } from 'react'
import { AllTableAction } from './component/AllTableAction'
import { Backpack, PersonHeight, } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function All() {
    const [active, setActive] = useState(1)

    const AllList = [
        {
            id: 1,
            student_id: "SCH2026008",
            class_id: "001",
            class_name: "10th",
            section: "A",
            student_name: "Hiren ray",
            student_gender: "Male",
            sudent_age: "08/10/2026",
            student_phone: "+91 1234567890",
        },
        {
            id: 2,
            student_id: "SCH2026009",
            class_id: "001",
            class_name: "10th",
            section: "A",
            student_name: "Hiren ray",
            student_gender: "Male",
            sudent_age: "08/10/2026",
            student_phone: "+91 1234567890",
        },
        {
            id: 3,
            student_id: "SCH20260010",
            class_id: "001",
            class_name: "10th",
            section: "A",
            student_name: "Hiren ray",
            student_gender: "Male",
            sudent_age: "08/10/2026",
            student_phone: "+91 1234567890",
        },
        {
            id: 4,
            student_id: "SCH20260011",
            class_id: "001",
            class_name: "10th",
            section: "A",
            student_name: "Hiren ray",
            student_gender: "Male",
            sudent_age: "08/10/2026",
            student_phone: "+91 1234567890",
        },
        {
            id: 5,
            student_id: "SCH20260012",
            class_id: "001",
            class_name: "10th",
            section: "A",
            student_name: "Hiren ray",
            student_gender: "Male",
            sudent_age: "08/10/2026",
            student_phone: "+91 1234567890",
        }
    ]
    const fieldList = [
        {
            id: 1,
            label: "Student ID"
        },
        {
            id: 2,
            label: "Class ID"
        },
        {
            id: 3,
            label: "Class Name"
        },
        {
            id: 4,
            label: "Section"
        },
        {
            id: 5,
            label: "Name"
        },
        {
            id: 6,
            label: "Gender"
        },
        {
            id: 7,
            label: "Age"
        },
        {
            id: 8,
            label: "Phone No"
        }
    ]
    const option = [
        {
            id: 1,
            label: "Edit"
        },
        {
            id: 2,
            label: "Promote"
        },
        {
            id: 3,
            label: "Transfer"
        }, ,
        {
            id: 4,
            label: "Punnished"
        },
        {
            id: 5,
            label: "Suspend"
        },
    ]
    const menu = [
        {
            id: 1,
            label: "All",
            src: "all",
            icon: <PersonHeight />,
        },
        {
            id: 2,
            label: "Class 1",
            src: "class-1",
            icon: <Backpack />,
        },
        {
            id: 3,
            label: "Class 2",
            src: "class-2",
            icon: <Backpack />,
        },
        {
            id: 4,
            label: "Class 3",
            src: "class-3",
            icon: <Backpack />,
        },
        {
            id: 5,
            label: "Class 4",
            src: "class-4",
            icon: <Backpack />,
        }, {
            id: 6,
            label: "Class 5",
            src: "class-5",
            icon: <Backpack />,
        },
        {
            id: 7,
            label: "Class 6",
            src: "class-6",
            icon: <Backpack />,
        },
        {
            id: 8,
            label: "Class 7",
            src: "class-7",
            icon: <Backpack />,
        },
        {
            id: 9,
            label: "Class 8",
            src: "class-8",
            icon: <Backpack />,
        },
        {
            id: 10,
            label: "Class 9",
            src: "class-9",
            icon: <Backpack />,
        },
        {
            id: 11,
            label: "Class 10",
            src: "class-10",
            icon: <Backpack />,
        },
        {
            id: 12,
            label: "Class 11",
            src: "class-11",
            icon: <Backpack />,
        },
        {
            id: 13,
            label: "Class 12",
            src: "class-12",
            icon: <Backpack />,
        },




    ]
    const handelActive = (id) => {
        setActive(id)
    }
    return (
        <div className='grid gap-4 '>
            <div className="menu border-b border-black/10 py-2 w-full flex overflow-x-scroll ">
                {menu.map((item, index) => (
                    <Button onClick={() => handelActive(item.id)} key={index} className={`px-6 cursor-pointer text-normal ${active === item.id ? "" : "bg-secondary hover:bg-primary/50"}`}>{item.icon} {item.label}</Button>
                ))}
            </div>
            <AllTableAction fieldList={fieldList} option={option} studentList={AllList} />
        </div>
    )
}
