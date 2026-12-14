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

export function Tablelist({ fieldList, data, option }) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    {fieldList.map((item, index) => (
                        <TableHead key={index}>{item}</TableHead>
                    ))}
                </TableRow>
            </TableHeader>
            <TableBody>

                {data?.map((data, index) => (
                    <TableRow key={index}>
                        <TableCell className="font-medium">{data.sem_id}</TableCell>

                        <TableCell className="font-medium">{data.sem_code}</TableCell>
                        <TableCell>{data.sem_name}</TableCell>
                        <TableCell>{data.ac_id}</TableCell>
                        <TableCell>{data.start}</TableCell>
                        <TableCell>{data.end}</TableCell>


                        {/* <TableCell>{DateTime.fromFormat(data.joining_date, "yyyy-MM-dd HH:mm:ss", { zone: "Asia/Kolkata" }).toFormat("hh:mm a")}</TableCell> */}


                        <TableCell className="text-right">
                            <DropdownMenu>
                                <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="size-8"><MoreHorizontalIcon /><span className="sr-only">Open menu</span></Button>} />
                                <DropdownMenuContent align="end">
                                    {option.map((item) => (
                                        <DropdownMenuItem key={item.id} className={item.id === 2 ? "text-red-600 " : ""}>{item.label}</DropdownMenuItem>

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
