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


export default function AcademicForm({ next }) {

    const [startDate, setStartDate] = useState()
    const [endDate, setEndDate] = useState()

    const [formData, setFormData] = useState({
        firstName: "",
        middleName: "",
        lastName: "",
        age: "",
        phone: "",
        email: "",
        whatsapp: "",
        fatherName: "",
        motherName: "",
        religion: "",
        cast: "",
        nationality: "",
        anualIncome: "",
        incomeSource: "",
        landMark: "",
        city: "",
        district: "",
        state:"",
        pinCode:"",
        address:""
    })

    const [tnFormdata, setTnFormdata] = useState({
        prvschoolName: "",
        prvschoolContact: "",
        prvschoolContact: "",
        prvschoolAddress: "",
        prvschoolBoard: "",
        prvschoolClass: "",
        prvschoolPassingmark: "",
        motherName: "",
    })

    const handleChangeTrn = (e) => {
        const { name, value } = e.target

        setTnFormdata((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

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
    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const [isChecked, setIsChecked] = useState(false)


    return (
        <div className="w-full  p-6 bg-white rounded-2xl ">
            <form>
                <FieldGroup>
                    <FieldSet>
                        <FieldLegend>New Registration Form</FieldLegend>
                        <FieldDescription>
                            Enter Your Valied Details With Proof for Fast Approved
                        </FieldDescription>
                        <div className="grid md:grid-cols-2 gap-8">
                            <FieldGroup className={"gap-2 "}>
                                <Field className={"grid  grid-cols-3"}>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            First Name <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.firstName}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Middle Name <span className='text-gray-500'>(optional)</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.middleName}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Last Name <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.lastName}
                                            onChange={handleChange}
                                        />
                                    </div>

                                </Field>
                                <Field className={"grid  grid-cols-2 items-center"}>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Age <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <p className='p-[6px]' />
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.age}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="">
                                        <Field>
                                            <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                                Date Of Birth <span className='text-red-500'>*</span>
                                            </FieldLabel>
                                            <Popover>
                                                <PopoverTrigger render={<Button variant={"outline"} data-empty={!endDate} className="w-[212px] justify-between text-left font-normal data-[empty=true]:text-muted-foreground">{endDate ? format(endDate, "PPP") : <span>Pick End date</span>}<ChevronDownIcon data-icon="inline-end" /></Button>} />
                                                <PopoverContent className="w-auto p-0" align="start">
                                                    <Calendar
                                                        mode="single"
                                                        selected={endDate}
                                                        onSelect={setEndDate}
                                                        defaultMonth={endDate}
                                                    />
                                                </PopoverContent>
                                            </Popover>
                                        </Field>
                                    </div>

                                </Field>
                                <FieldSeparator className={"p-6"} />

                                <div className="grid py-4">
                                    <Field orientation="horizontal">
                                        <Checkbox checked={isChecked} onCheckedChange={(checked) => setIsChecked(Boolean(checked))} id="terms-checkbox-basic" name="terms-checkbox-basic" />
                                        <FieldLabel htmlFor="terms-checkbox-basic">
                                            Your Are Transferd Student  (✓ | ✕)
                                        </FieldLabel>
                                    </Field>
                                </div>
                                <Field className={` ${isChecked === true ? "" : "text-gray-500"} grid  grid-cols-3`}>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j ">
                                            Prev School Name  <span className={` ${isChecked === true ? "text-red-500" : "text-gray-500"}`}>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            disabled={isChecked === false}
                                            className={"bg-white"}
                                            value={tnFormdata.prvschoolName}
                                            onChange={handleChangeTrn}
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Prev Scholl Contact  <span className={` ${isChecked === true ? "text-red-500" : "text-gray-500"}`}>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder="Phone & Email "
                                            required
                                            disabled={isChecked === false}
                                            className={"bg-white"}
                                            value={tnFormdata.prvschoolContact}
                                            onChange={handleChangeTrn}
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Prev Scholl Address <span className={` ${isChecked === true ? "text-red-500" : "text-gray-500"}`}>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            disabled={isChecked === false}
                                            className={"bg-white"}
                                            value={tnFormdata.prvschoolAddress}
                                            onChange={handleChangeTrn}
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Prev Board <span className={` ${isChecked === true ? "text-red-500" : "text-gray-500"}`}>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder="CBSE,WBCHSE,WBCSE,ASSEB"
                                            required
                                            disabled={isChecked === false}
                                            className={"bg-white"}
                                            value={tnFormdata.prvschoolBoard}
                                            onChange={handleChangeTrn}
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Prev Class <span className={` ${isChecked === true ? "text-red-500" : "text-gray-500"}`}>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder="1st - 12th "
                                            required
                                            disabled={isChecked === false}
                                            className={"bg-white"}
                                            value={tnFormdata.prvschoolClass}
                                            onChange={handleChangeTrn}
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Prev Passing Marks <span className={` ${isChecked === true ? "text-red-500" : "text-gray-500"}`}>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            disabled={isChecked === false}
                                            className={"bg-white"}
                                            value={tnFormdata.prvschoolPassingmark}
                                            onChange={handleChangeTrn}
                                        />
                                    </div>

                                </Field>
                                <FieldSeparator className={"p-6"} />
                                <Field className={"grid  grid-cols-3"}>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Phone No. <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.phone}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Email <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder="Phone & Email "
                                            required
                                            className={"bg-white"}
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="grid">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                            Whatsapp No. <span className='text-gray-500'>(optional)</span>
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-card-name-43j"
                                            placeholder=""
                                            required
                                            className={"bg-white"}
                                            value={formData.whatsapp}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </Field>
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
                                            value={formData.fatherName}
                                            onChange={handleChange}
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
                                            value={formData.motherName}
                                            onChange={handleChange}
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
                                            value={formData.religion}
                                            onChange={handleChange}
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
                                            value={formData.cast}
                                            onChange={handleChange}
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
                                            value={formData.nationality}
                                            onChange={handleChange}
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
                                            value={formData.anualIncome}
                                            onChange={handleChange}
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
                                            value={formData.incomeSource}
                                            onChange={handleChange}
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
                                            value={formData.landMark}
                                            onChange={handleChange}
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
                                            value={formData.city}
                                            onChange={handleChange}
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
                                            value={formData.district}
                                            onChange={handleChange}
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
                                            value={formData.state}
                                            onChange={handleChange}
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
                                             value={formData.pinCode}
                                            onChange={handleChange}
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

                                            value={formData.address}
                                            onChange={handleChange}
                                        />
                                    </div>

                                </Field>

                            </FieldGroup>
                        </div>

                    </FieldSet>

                    <FieldSeparator />
                    <Field orientation="horizontal" className={"py-6 flex justify-center"}>
                        <div className='w-full fixed bottom-0  py-4 bottom-0 flex justify-center gap-4'>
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
