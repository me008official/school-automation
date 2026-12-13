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

export function TableActions({ fieldList, staffList, option }) {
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

        {staffList.map((data, index) => (
          <TableRow key={data.employ_id}>
            <TableCell className="font-medium">{data.employ_id}</TableCell>
            <TableCell>{data.full_name}</TableCell>
            <TableCell>{data.employment_type}</TableCell>
            <TableCell>{data.phone_no}</TableCell>

            <TableCell>{data.exprience_years}</TableCell>

            <TableCell>{data.sallery}</TableCell>
            <TableCell>{DateTime.fromFormat(data.joining_date, "yyyy-MM-dd HH:mm:ss", { zone: "Asia/Kolkata" }).toFormat("hh:mm a")}</TableCell>


            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="size-8"><MoreHorizontalIcon /><span className="sr-only">Open menu</span></Button>} />
                <DropdownMenuContent align="end">
                  {option.map((item) => (
                    <DropdownMenuItem key={item.id} className={item.id === 4 ? "text-red-600 ":""}>{item.label}</DropdownMenuItem>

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
