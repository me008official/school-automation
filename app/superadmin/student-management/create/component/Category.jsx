
import React, { useEffect, useState } from 'react'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Tablelist } from '../ui/Tablelist'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import axios from 'axios'
import { toast } from 'sonner'
import { CategoryTable } from '../ui/CategoryTable'
export default function Category() {

    const field = [
        "Category ID", "Category Code", "Category Name", "Academy Year", "Action"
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

    const [category, setCategory] = useState()
    const [refresh, setRefresh] = useState(false);
    const [academic, setAcademic] = useState([])


    useEffect(() => {
        handelAcademic()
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


    const [categoryName, setCategoryName] = useState()
    //   const [classValue, setClassValue] = useState()
    const [acid, setAcid] = useState()


    const nextPreviewNumber = (category?.length || 0) + 1;
    const previewSemId = `CAT-${String(nextPreviewNumber).padStart(5, '0')}`;

    const newData = {
        sem_id: previewSemId,
        sem_code: `CAT-${acid}`,
        ac_id: acid,
        sem_name: categoryName,
    }

    const handelApiCallCategory = async () => {
        const res = await axios.post("/api/v2/superadmin/student/create/category", {
            categoryName, acid,
        })
        if (!res.status === 200) {
            return toast.error(res.data.message || "Server error")
        }
        console.log(newData)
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
    return (
        <div className='grid lg:grid-cols-2 gap-6 '>
            <form className='grid gap-4'>
                <FieldGroup>
                    <FieldLabel>Create Category</FieldLabel>

                    <Field>
                        <FieldLabel>Category Name</FieldLabel>
                        <Input
                            value={categoryName}
                            onValueChange={setCategoryName}
                            placeholder="Art,Commarce,Sicence,Vocational"
                        />
                    </Field>
                    <Field>
                        <FieldLabel>Select Academic Year</FieldLabel>
                        <Select value={acid}
                            onValueChange={setAcid}>
                            <SelectTrigger id="checkout-exp-month-ts6"
                                className={"bg-white"}
                            >
                                <SelectValue  placeholder="Select Academic"  />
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
                    <Button className={"cursor-pointer"} onClick={(e) => handelApiCallCategory()}>Submit</Button>
                </div>
            </form>
            <div>
                <CategoryTable fieldList={field} option={Option} data={category} />
            </div>
        </div>
    )
}
