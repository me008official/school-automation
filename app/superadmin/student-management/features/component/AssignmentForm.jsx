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
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { format } from "date-fns"
import { ChevronDownIcon, Globe, WifiPen } from "lucide-react"

import { Calendar } from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { ImageUpload } from './ImageUpload'
export default function AssignmentForm() {
    const [assigndate, setAssignDate] = useState()
    const [submissiondate, setSubmissionDate] = useState()


    const Assigntype = [
        { label: "Type", value: null },
        { label: "Home Work", value: "home-work" },
        { label: "Class Work", value: "class-work" },
        { label: "Project", value: "project" },
        { label: "Practical", value: "practical" },

    ]

    const subject = [
        { id: 0, label: "Select Subject", value: null },
        { id: 1, label: "Bengali", value: "bengali" },
        { id: 2, label: "English", value: "english" },
        { id: 3, label: "Hindi", value: "hindi" },
        { id: 4, label: "Nepali", value: "nepali" },
        { id: 5, label: "Math", value: "math" },
        { id: 6, label: "Physics", value: "physics" },
        { id: 7, label: "Chemistry", value: "chemistry" },
        { id: 8, label: "Biology", value: "biology" },

    ]
    const Class = [
        { id: 0, label: "Select Class", value: null },
        { id: 1, label: "1", value: "1" },
        { id: 2, label: "2", value: "2" },
        { id: 3, label: "3", value: "3" },
        { id: 4, label: "4", value: "5" },
        { id: 5, label: "5", value: "5" },
        { id: 6, label: "6", value: "6" },
        { id: 7, label: "7", value: "7" },
        { id: 8, label: "8", value: "8" },
        { id: 9, label: "9", value: "9" },
        { id: 10, label: "10", value: "10" },
        { id: 11, label: "11", value: "11" },
        { id: 12, label: "12", value: "12" },
    ]
    const Section = [
        { id: 0, label: "Select Section", value: null },
        { id: 1, label: "A", value: "a" },
        { id: 2, label: "B", value: "b" },
        { id: 3, label: "C", value: "c" },
        { id: 4, label: "D", value: "d" },
    ]
    return (
        <div className="w-full  p-4 bg-white rounded-2xl ">
            <form>
                <FieldGroup>
                    <FieldSet>
                        <FieldLegend>Create New Assignment</FieldLegend>
                        <FieldDescription>
                            Enter assignment details and publish to students
                        </FieldDescription>
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                    Assignment Title
                                </FieldLabel>
                                <Input
                                    id="checkout-7j9-card-name-43j"
                                    placeholder="Bengali Chapter 24"
                                    required
                                    className={"bg-white"}

                                />
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="checkout-exp-month-ts6">
                                    Subject
                                </FieldLabel>
                                <Select items={subject} className="">
                                    <SelectTrigger id="checkout-exp-month-ts6"
                                        className={"bg-white"}
                                    >
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            {subject.map((item) => (
                                                <SelectItem key={item.id} value={item.value}>
                                                    {item.label}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </Field>
                            <div className="flex gap-6">
                                <Field>
                                    <FieldLabel htmlFor="checkout-exp-month-ts6">
                                        Class
                                    </FieldLabel>
                                    <Select items={Class}>
                                        <SelectTrigger id="checkout-exp-month-ts6"
                                            className={"bg-white"}
                                        >
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                {Class.map((item) => (
                                                    <SelectItem key={item.id} value={item.value}>
                                                        {item.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="checkout-exp-month-ts6">
                                        Section
                                    </FieldLabel>
                                    <Select items={Section}>
                                        <SelectTrigger id="checkout-exp-month-ts6"
                                            className={"bg-white"}
                                        >
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                {Section.map((item) => (
                                                    <SelectItem key={item.id} value={item.value}>
                                                        {item.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </Field>
                            </div>
                            <Field>
                                <FieldLabel htmlFor="checkout-7j9-card-number-uw1">
                                    Assignment Description *
                                </FieldLabel>
                                <Textarea
                                    id="checkout-7j9-card-number-uw1"
                                    placeholder="Write You Assignment Description "
                                    required
                                    className={"bg-white"}
                                />
                            </Field>

                            <div className="flex gap-6">
                                <Popover>
                                    <PopoverTrigger render={<Button variant={"outline"} data-empty={!assigndate} className="w-[212px] justify-between text-left font-normal data-[empty=true]:text-muted-foreground">{assigndate ? format(assigndate, "PPP") : <span>Pick Assign date</span>}<ChevronDownIcon data-icon="inline-end" /></Button>} />
                                    <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={assigndate}
                                            onSelect={setAssignDate}
                                            defaultMonth={assigndate}
                                        />
                                    </PopoverContent>
                                </Popover>
                                <Popover>
                                    <PopoverTrigger render={<Button variant={"outline"} data-empty={!submissiondate} className="w-[212px] justify-between text-left font-normal data-[empty=true]:text-muted-foreground">{submissiondate ? format(submissiondate, "PPP") : <span>Submission date</span>}<ChevronDownIcon data-icon="inline-end" /></Button>} />
                                    <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={submissiondate}
                                            onSelect={setSubmissionDate}
                                            defaultMonth={submissiondate}
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>
                        </FieldGroup>
                    </FieldSet>
                    <div className="flex gap-6">
                        <Field>
                            <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                Totla Marks
                            </FieldLabel>
                            <Input
                                id="checkout-7j9-card-name-43j"
                                placeholder="50,60"
                                required
                                className={"bg-white"}

                            />
                        </Field>
                        <Field>
                            <FieldLabel htmlFor="checkout-exp-month-ts6">
                                Assignment Type
                            </FieldLabel>
                            <Select items={Assigntype}>
                                <SelectTrigger id="checkout-exp-month-ts6"
                                    className={"bg-white"}
                                >
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        {Assigntype.map((item) => (
                                            <SelectItem key={item.value} value={item.value}>
                                                {item.label}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </Field>
                    </div>
                    <FieldSeparator />
                    <ImageUpload/>
                    <Field orientation="horizontal">
                        <Button type="submit" className={"text-normal cursor-pointer"}><Globe/> Submit</Button>
                        <Button variant="outline" type="button" className={"cursor-pointer"}>
                            <WifiPen/>
                            Save Draft
                        </Button>
                    </Field>
                </FieldGroup>
            </form>
        </div>
    )
}
