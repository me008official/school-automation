import React, { useEffect, useState } from 'react'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Tablelist } from '../ui/Tablelist'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import axios from 'axios'
import { toast } from 'sonner'
export default function Semester() {

    const field = [
        "Sem ID", "Sem Code", "Sem Name", "Academy Year", "Action"
    ]
    const Option = [
        {
            id: 1,
            label: "Edit",
        },
        {
            id: 2,
            label: "Delete",
        }
    ]

    const data = [
        {
            id: 1,
            sem_id: "UNQ-SEM-2026-2027",
            sem_code: "SEM-2026-2027",
            ac_year: "2026-2027",
            sem_name: "1ST SAME"
        }
    ]
    // const Section = [
    //     { academic_id: null, academic_code: null, academic_name: "Select Section" },
    //     { academic_id: "AC-001-2026-2027", academic_code: "AC-001", academic_name: "2026-2027" },
    //     { academic_id: "AC-001-2027-2028", academic_code: "AC-001", academic_name: "2027-2028" },
    // ]
    const [academic, setAcademic] = useState([])


    useEffect(() => {
        handelAcademic()
    }, [])

    const handelAcademic = async () => {
        const res = await axios.get("/api/v2/superadmin/academic")
        if (!res === 200) {
            return toast.error("Server Errror")
        }
        // const data =  JSON.stringify(res.data.result)
        return setAcademic(Array.isArray(res.data.result)
            ? res.data.result
            : res.data.result
                ? [res.data.result]
                : [])
    }


    const [semname, setSemname] = useState()
    const [acid, setAcid] = useState()
    const [startMonth, setStartMonth] = useState()
    const [endMonth, setEndMonth] = useState()

    const handelApiCallSem = async () => {
        const res = await axios.post("/api/v2/superadmin/student/create/semester", {
            semname, acid,startMonth,endMonth
        })
        if (!res.status === 200) {
            return toast.error(res.data.message || "Server error")
        }
        toast.success(res.data.message || "Semester Genrete Succesfull")
    }

    const month = [
        "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"
    ]
    return (
        <div className='grid lg:grid-cols-2 gap-6 '>
            <form className='grid gap-4'>
                <FieldGroup>
                    <FieldLabel>Genrate Semester ID</FieldLabel>

                    <Field>
                        <FieldLabel>Semister Name</FieldLabel>
                        <Input
                            value={semname}
                            onValueChange={setSemname}
                            placeholder="SEMESTER-1 - SEMESTER-3"
                        />
                    </Field>
                    <div className=" grid md:grid-cols-2">
                        <Field>
                            <FieldLabel>Select Start Month</FieldLabel>
                            <Select value={startMonth}
                                onValueChange={setStartMonth}>
                                <SelectTrigger id="checkout-exp-month-ts6"
                                    className={"bg-white"}
                                >
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        {month?.map((item) => (
                                            <SelectItem key={item} value={item}>
                                                {item}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </Field>
                        <Field>
                            <FieldLabel>Select End Month</FieldLabel>
                            <Select value={endMonth}
                                onValueChange={setEndMonth}>
                                <SelectTrigger id="checkout-exp-month-ts6"
                                    className={"bg-white"}
                                >
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        {month?.map((item) => (
                                            <SelectItem key={item} value={item}>
                                                {item}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </Field>
                    </div>


                    <Field>
                        <FieldLabel>Select Academic Year</FieldLabel>
                        <Select value={acid}
                            onValueChange={setAcid}>
                            <SelectTrigger id="checkout-exp-month-ts6"
                                className={"bg-white"}
                            >
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {academic?.map((item) => (
                                        <SelectItem key={item.academic_id} value={item.academic_id}>
                                            {item.academic_name}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </Field>
                </FieldGroup>
                <div className='w-full '>
                    <Button onClick={(e) => handelApiCallSem()}>Submit</Button>
                </div>
            </form>
            <div>
                <Tablelist fieldList={field} option={Option} data={data} />
            </div>
        </div>
    )
}
