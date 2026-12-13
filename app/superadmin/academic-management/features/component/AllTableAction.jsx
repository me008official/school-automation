"use client"
import { MoreHorizontalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { DateTime } from "luxon"
import { Switch } from "@/components/ui/switch"
import { useState } from "react"

export function AllTableAction({ fieldList, academicList, option }) {

    const [isEnabled, setIsEnabled] = useState(true)
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    {fieldList.map((item, index) => (
                        <TableHead key={index}>{item.label}</TableHead>
                    ))}
                </TableRow>
            </TableHeader>
            <TableBody>

                {academicList?.map((data, index) => (
                    <TableRow key={index}>
                        <TableCell className="font-medium">{data?.academic_id}</TableCell>

                        <TableCell className="font-medium">{data?.academic_code}</TableCell>
                        <TableCell>{data?.academic_name}</TableCell>

                        <TableCell> {DateTime.fromISO(data.academic_start, { zone: "Asia/Kolkata" }).toFormat("dd LLL yyyy")}</TableCell>
                        <TableCell>{DateTime.fromISO(data.academic_end, { zone: "Asia/Kolkata" }).toFormat("dd LLL yyyy")}</TableCell>
                        <TableCell>
                            <div className="flex items-center space-x-2">
                                <Switch checked={data?.status === isEnabled} onCheckedChange={setIsEnabled} id="airplane-mode" />
                            </div>
                        </TableCell>
                        <TableCell className="text-right">
                            <DropdownMenu>
                                <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="size-8"><MoreHorizontalIcon /><span className="sr-only">Open menu</span></Button>} />
                                <DropdownMenuContent align="end">
                                    {option.map((item) => (
                                        <DropdownMenuItem key={item.id} className={item.id === 4 || item.id === 5 ? "text-red-600 " : ""}>{item.label}</DropdownMenuItem>

                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </TableCell>


                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
