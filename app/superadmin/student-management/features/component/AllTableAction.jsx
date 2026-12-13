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

export function AllTableAction({ fieldList, studentList, option }) {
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

        {studentList.map((data, index) => (
          <TableRow key={data.student_id}>
            <TableCell className="font-medium">{data.student_id}</TableCell>
            <TableCell>{data.class_id}</TableCell>
            <TableCell>{data.class_name}</TableCell>
            <TableCell>{data.section}</TableCell>

            <TableCell>{data.student_name}</TableCell>

            <TableCell>{data.student_gender}</TableCell>
            <TableCell>{data.sudent_age}</TableCell>
            <TableCell>{data.student_phone}</TableCell>

            {/* <TableCell>{DateTime.fromFormat(data.joining_date, "yyyy-MM-dd HH:mm:ss", { zone: "Asia/Kolkata" }).toFormat("hh:mm a")}</TableCell> */}


            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="size-8"><MoreHorizontalIcon /><span className="sr-only">Open menu</span></Button>} />
                <DropdownMenuContent align="end">
                  {option.map((item) => (
                    <DropdownMenuItem key={item.id} className={item.id === 4 || item.id ===5 ? "text-red-600 ":""}>{item.label}</DropdownMenuItem>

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
