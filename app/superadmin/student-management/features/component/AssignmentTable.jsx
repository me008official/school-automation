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

export function AssignmentTable({ fieldlist, assignment, option }) {
  return (
    <Table >
      <TableHeader>
        <TableRow>
          {fieldlist.map((item, index) => (
            <TableHead key={index}>{item.label}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>

        {assignment.map((data, index) => (
          <TableRow key={index}>
            <TableCell className="font-medium">{data.assigment_id}</TableCell>
            <TableCell>{data.assignment_title}</TableCell>
            <TableCell>{data.assignment_description}</TableCell>
            <TableCell>{data.assignment_type}</TableCell>

            <TableCell>{data.subject}</TableCell>

            <TableCell>{data.class}</TableCell>
            <TableCell>{data.section}</TableCell>


            <TableCell>{DateTime.fromFormat(data.assign_date, "yyyy-MM-dd HH:mm:ss", { zone: "Asia/Kolkata" }).toFormat("hh:mm a")}</TableCell>
            <TableCell>{DateTime.fromFormat(data.sumisstion_date, "yyyy-MM-dd HH:mm:ss", { zone: "Asia/Kolkata" }).toFormat("hh:mm a")}</TableCell>


            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="size-8"><MoreHorizontalIcon /><span className="sr-only">Open menu</span></Button>} />
                <DropdownMenuContent align="end">
                  {option.map((item) => (
                    <DropdownMenuItem key={item.id} className={item.id === 2 ?"text-red-600 ":""}>{item.label}</DropdownMenuItem>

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
