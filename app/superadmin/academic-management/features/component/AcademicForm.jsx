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
import { ChevronDownIcon, Globe, WifiPen } from "lucide-react"

import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import axios from 'axios'
import { apiToast } from '@/app/superadmin/mainComponent/apiToast'



export default function AcademicForm() {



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

    return (
        <div className="w-full  p-4 bg-white rounded-2xl ">
            <form>
                <FieldGroup>
                    <FieldSet>
                        <FieldLegend>Create New Academic</FieldLegend>
                        <FieldDescription>
                            Enter Your Academic Details
                        </FieldDescription>
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                    Academic Name
                                </FieldLabel>
                                <Input
                                    id="checkout-7j9-card-name-43j"
                                    placeholder="2026-2027"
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
                            </Field>
                        </FieldGroup>
                    </FieldSet>

                    <div className="flex gap-6">
                        <Field>
                            <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                Start Date
                            </FieldLabel>
                            <Popover>
                                <PopoverTrigger render={<Button variant={"outline"} data-empty={!startDate} className="w-[212px] justify-between text-left font-normal data-[empty=true]:text-muted-foreground">{startDate ? format(startDate, "PPP") : <span>Pick Start date</span>}<ChevronDownIcon data-icon="inline-end" /></Button>} />
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={startDate}
                                        onSelect={setStartDate}
                                        defaultMonth={startDate}
                                    />
                                </PopoverContent>
                            </Popover>
                        </Field>
                        <Field>
                            <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                End Date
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
                    <Field>
                        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                            Note for Academic
                        </FieldLabel>
                        <Textarea
                            id="checkout-7j9-card-name-43j"
                            placeholder="Write Somthing note "
                            required
                            className={"bg-white"}
                            value={formData.note}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    setNote: e.target.value,
                                })
                            }

                        />
                    </Field>

                    <FieldSeparator />
                    <Field orientation="horizontal">
                        <Button onClick={() => handelCreateAPi()} className={"text-normal cursor-pointer"}><Globe /> Submit</Button>
                        <Button variant="outline" type="button" className={"cursor-pointer"}>
                            <WifiPen />
                            Save Draft
                        </Button>
                    </Field>
                </FieldGroup>
            </form>
        </div>
    )
}
