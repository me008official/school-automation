"use client"
import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSeparator,
    FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { format } from "date-fns"
import { ChevronDownIcon, ChevronRight, Eraser, Globe, WifiPen } from "lucide-react"

import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import axios from 'axios'
import { apiToast } from '@/app/superadmin/mainComponent/apiToast'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { ClassTable } from './ClassTable'


export default function Form2({ next }) {

    const [startDate, setStartDate] = useState()
    const [endDate, setEndDate] = useState()

    const [formData, setFormData] = useState({})
    const formatDate = (date) => {
        if (!date) return ""

        const year = date.getFullYear()
        const month = String(date.getMonth() + 1).padStart(2, "0")
        const day = String(date.getDate()).padStart(2, "0")

        return `${year}-${month}-${day}`
    }


    const handelCreateAPi = async () => {
        const res = await apiToast(axios.post('/api/v2/superadmin/academic', { name: formData.setName, start: formatDate(startDate), end: formatDate(endDate), note: formData.setNote }),
            {
                loading: "Creating Academic...",
                success: "Academic created successfully!",
                error: "Failed to create Academic.",
            }
        )
        return res

    }

    const [isChecked, setIsChecked] = useState(false)

    const classes = [
        { class_id: "SC-1-2026-2027", label: "1", value: "1" },
        { class_id: "SC-2-2026-2027", label: "2", value: "2" },
        { class_id: "SC-3-2026-2027", label: "3", value: "3" },
        { class_id: "SC-4-2026-2027", label: "4", value: "4" },
        { class_id: "SC-5-2026-2027", label: "5", value: "5" },
        { class_id: "SC-6-2026-2027", label: "6", value: "6" },
        { class_id: "SC-7-2026-2027", label: "7", value: "7" },
        { class_id: "SC-8-2026-2027", label: "8", value: "8" },
        { class_id: "SC-9-2026-2027", label: "9", value: "9" },
        { class_id: "SC-10-2026-2027", label: "10", value: "10" },
        { class_id: "SC-11-2026-2027", label: "11", value: "11" },
        { class_id: "SC-12-2026-2027", label: "12", value: "12" },

    ]


    return (
        <div className="w-full  p-6 bg-white rounded-2xl ">
            <form>
                <FieldGroup>
                    <FieldSet>
                        <FieldLegend>New Registration Form</FieldLegend>
                        <FieldDescription>
                            Enter Your Valied Details With Proof for Fast Approved
                        </FieldDescription>
                        <div className="grid grid-cols-2 gap-8">
                            <FieldGroup className={"gap-2 "}>
                                <Field className={"grid grid-col-1"}>
                                    <div className="grid w-full">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j" className={"w-full"}>
                                            Class <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Select items={classes}>
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="1,12" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    {classes.map((item) => (
                                                        <SelectItem key={item.value} value={item.value}>
                                                            {item.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </Field>
                                <Field className={"grid  grid-cols-1 items-center py-4"}>
                                    <ClassTable/>
                                </Field>
                                <FieldSeparator className={"p-6"} />

                            </FieldGroup>
                            <FieldGroup>
                                <Field className={"grid  grid-cols-2"}>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Father Name  <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    setName: e.target.value,
                                                })
                                            }
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Mother Name  <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    setName: e.target.value,
                                                })
                                            }
                                        />
                                    </div>

                                </Field>
                                <Field className={"grid  grid-cols-3"}>

                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Religion  <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    setName: e.target.value,
                                                })
                                            }
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Cast  <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    setName: e.target.value,
                                                })
                                            }
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Nationality  <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    setName: e.target.value,
                                                })
                                            }
                                        />
                                    </div>


                                </Field>
                                <Field className={"grid  grid-cols-2"}>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Anual Income  <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    setName: e.target.value,
                                                })
                                            }
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Income Source  <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    setName: e.target.value,
                                                })
                                            }
                                        />
                                    </div>

                                </Field>
                                <Field className={"grid  grid-cols-3"}>

                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Landmark/House No/Near  <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    setName: e.target.value,
                                                })
                                            }
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            City  <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    setName: e.target.value,
                                                })
                                            }
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            District  <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    setName: e.target.value,
                                                })
                                            }
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            State  <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    setName: e.target.value,
                                                })
                                            }
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Pin Code  <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    setName: e.target.value,
                                                })
                                            }
                                        />
                                    </div>
                                </Field>
                                <Field className={"grid  grid-cols-1"}>


                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Full Adress  <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Textarea
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    setName: e.target.value,
                                                })
                                            }
                                        />
                                    </div>

                                </Field>

                            </FieldGroup>
                        </div>

                    </FieldSet>

                    <FieldSeparator />
                    <Field orientation="horizontal" className={"py-6"}>
                        <div className='w-full fixed py-4 bottom-0 flex justify-center gap-4'>
                            <Button onClick={() => next()} className={"text-normal cursor-pointer p-6 text-lg rounded-full"}><ChevronRight /> Next</Button>
                            <Button variant="outline" type="button" className={"cursor-pointer p-6 text-lg rounded-full"}>
                                <Eraser />
                                Clear
                            </Button>
                        </div>

                    </Field>
                </FieldGroup>
            </form>
        </div>
    )
}
