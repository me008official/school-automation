
import React, { useEffect, useState } from 'react'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Tablelist } from '../ui/Tablelist'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import axios from 'axios'
import { toast } from 'sonner'

import { SubjectTable } from '../ui/SubjectTable'
export default function Subject() {

    const field = [
        "Subject Code", "Subject Name", "Category", "Academy Year", "Action"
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

    const [subject, setSubject] = useState()
    const [category, setCategory] = useState()
    const [refresh, setRefresh] = useState(false);
    const [academic, setAcademic] = useState([])


    useEffect(() => {
        handelAcademic()
        handelGetSubject()
        handelGetCategory()
    }, [refresh])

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


    const [subjectName, setSubjectName] = useState()
    //   const [classValue, setClassValue] = useState()
    const [acid, setAcid] = useState()
    const [categoryId, setCategoryID] = useState()


    const handelApiCallSubject = async () => {
        const res = await axios.post("/api/v2/superadmin/student/create/subject", {
            subjectName, acid, categoryId
        })
        if (!res.status === 200) {
            return toast.error(res.data.message || "Server error")
        }

        setRefresh(prev => !prev);
        // setSemData((prv) => [...prv, newData])
        toast.success(res.data.message || "Semester Genrete Succesfull")
    }


    // get sem-data//
    const handelGetCategory = async () => {
        const res = await axios.get("/api/v2/superadmin/student/create/category")
        if (!res.status === 200) {
            return toast.error(res.data.message || "server error")
        }

        setCategory(Array.isArray(res.data.result)
            ? res.data.result
            : res.data.result
                ? [res.data.result]
                : []
        )
    }
    const handelGetSubject = async () => {
        const res = await axios.get("/api/v2/superadmin/student/create/subject")
        if (!res.status === 200) {
            return toast.error(res.data.message || "server error")
        }

        setSubject(Array.isArray(res.data.result)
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
                    <FieldLabel>Create Subject</FieldLabel>

                    <Field>
                        <FieldLabel>Subject Name</FieldLabel>
                        <Input
                            value={subjectName}
                            onValueChange={setSubjectName}
                            placeholder="First Language,Second Language,Math"
                        />
                    </Field>
                    <div className="grid grid-cols-2">
                        <Field>
                            <FieldLabel>Select Category</FieldLabel>
                            <Select value={categoryId}
                                onValueChange={setCategoryID}>
                                <SelectTrigger id="checkout-exp-month-ts6"
                                    className={"bg-white"}
                                >
                                    <SelectValue placeholder="Select Category" />

                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        {category?.map((item) => (
                                            <SelectItem key={item.category_id} value={item.category_id}>
                                                {item.category_name}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </Field>
                        <Field>
                            <FieldLabel>Select Academic Year</FieldLabel>
                            <Select value={acid}
                                onValueChange={setAcid}>
                                <SelectTrigger id="checkout-exp-month-ts6"
                                    className={"bg-white"}
                                >
                                    <SelectValue placeholder="Select Academic" />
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
                    </div>
                </FieldGroup>
                <div className='w-full '>
                    <Button className={"cursor-pointer"} onClick={(e) => handelApiCallSubject()}>Submit</Button>
                </div>
            </form>
            <div>
                <SubjectTable fieldList={field} option={Option} data={subject} />
            </div>
        </div>
    )
}
