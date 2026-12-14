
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
        "Sem ID", "Sem Code", "Sem Name", "Academy Year", "Start", "End", "Action"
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

    const [semData, setSemData] = useState()


    const [academic, setAcademic] = useState([])


    useEffect(() => {
        handelAcademic()
        handelGetSem()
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

    const nextPreviewNumber = (semData?.length || 0) + 1;
    const previewSemId = `SEM-${String(nextPreviewNumber).padStart(5, '0')}`;

    const newData = {
        sem_id: previewSemId,
        sem_code: `SEM-${acid}`,
        ac_id: acid,
        sem_name: semname,
        start: startMonth,
        end: endMonth
    }

    const handelApiCallSem = async () => {
        const res = await axios.post("/api/v2/superadmin/student/create/semester", {
            semname, acid, startMonth, endMonth
        })
        if (!res.status === 200) {
            return toast.error(res.data.message || "Server error")
        }
        console.log(newData)
        setSemData((prv) => [...prv, newData])
        toast.success(res.data.message || "Semester Genrete Succesfull")
    }

    const month = [
        "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"
    ]


    // get sem-data//
    const handelGetSem = async () => {
        const res = await axios.get("/api/v2/superadmin/student/create/semester")
        if (!res.status === 200) {
            return toast.error(res.data.message || "server error")
        }

        setSemData(Array.isArray(res.data.result)
            ? res.data.result
            : res.data.result
                ? [res.data.result]
                : []
        )
    }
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
                                    <SelectValue  placeholder="Select Academic"  />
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
                    <Button className={"cursor-pointer"} onClick={(e) => handelApiCallSem()}>Submit</Button>
                </div>
            </form>
            <div>
                <Tablelist fieldList={field} option={Option} data={semData} />
            </div>
        </div>
    )
}
