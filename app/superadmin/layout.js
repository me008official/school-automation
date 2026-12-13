import Sidebar from '@/components/Sidebar'
import React from 'react'
import { SquareDashedKanban, GraduationCap, TextSearch, IndianRupee, Clock10, CalendarRss, ChartNoAxesCombined, SearchCheck, Settings, NotebookPen, UserGroup, FingerprintPattern } from 'lucide-react'
import Search from '@/components/Search'
import HeaderProfile from '@/components/HeaderProfile'


export default function layout({ children }) {
    const sideBarData = [
        {
            id: 1,
            label: "Overview",
            src: "overview",
            icon: <SquareDashedKanban size={50} />,
        },
        {
            id: 2,
            label: "Student Management",
            src: "student-management",
            icon: <NotebookPen />,
            externalLink: [
                {
                    id: 1,
                    label: "Create",
                    src: "/createa"
                }
            ]
        },
        {
            id: 3,
            label: "Staff Management",
            src: "staff-management",
            icon: <UserGroup />,
            externalLink: [
                {
                    id: 1,
                    label: "Create",
                    src: "/create"
                }
            ]
        },
        {
            id: 4,
            label: "Attendence Management",
            src: "attendence-management",
            icon: <FingerprintPattern />,
            externalLink: [
                {
                    id: 1,
                    label: "Create",
                    src: "/create"
                }
            ]
        },
        {
            id: 5,
            label: "Academic Management",
            src: "academic-management",
            icon: <GraduationCap />,
            externalLink: [
                {
                    id: 1,
                    label: "Create",
                    src: "/create"
                }
            ]
        },
        {
            id: 6,
            label: "Examination &  Result",
            src: "exam-&-result",
            icon: <TextSearch />,
            externalLink: [
                {
                    id: 1,
                    label: "Create",
                    src: "/create"
                }
            ]
        },
        {
            id: 7,
            label: "Fees & Finance",
            src: "fees-&-finance",
            icon: <IndianRupee />,
            externalLink: [
                {
                    id: 1,
                    label: "Create",
                    src: "/create"
                }
            ]
        },
        {
            id: 8,
            label: "Time Table",
            src: "time-table",
            icon: <Clock10 />,
            externalLink: [
                {
                    id: 1,
                    label: "Create",
                    src: "/create"
                }
            ]
        },
        {
            id: 9,
            label: "Events & Activities",
            src: "evetns-acctivities",
            icon: <CalendarRss />,
            externalLink: [
                {
                    id: 1,
                    label: "Create",
                    src: "/create"
                }
            ]
        },
        {
            id: 10,
            label: "Report Analysis",
            src: "report-analysis",
            icon: <ChartNoAxesCombined />,
            externalLink: [
                {
                    id: 1,
                    label: "Create",
                    src: "/create"
                }
            ]
        },
        {
            id: 11,
            label: "Approval Center",
            src: "approval-center",
            icon: <SearchCheck />,
            externalLink: [
                {
                    id: 1,
                    label: "Create",
                    src: "/create"
                }
            ]
        },
        {
            id: 11,
            label: "Settings",
            src: "setting",
            icon: <Settings />,
            externalLink: [
                {
                    id: 1,
                    label: "Create",
                    src: "/create"
                }
            ]
        }
    ]



    return (
        <div className='bg-secondary flex gap-4'>
            <div className='left h-screen sticky top-0'>
                <Sidebar tabData={sideBarData} />
            </div>
            <div className='center  px-4 w-full h-screen flex flex-col gap-4 '>
                <div className='top flex w-full justify-between gap-4 py-2'>
                    <Search />
                    <HeaderProfile />
                </div>
                <div className='main-content rounded-t-2xl  bg-white  w-full h-full overflow-y-scroll sticky top-0'>
                    {children}
                </div>

            </div>
        </div>
    )
}
