import { MoreHorizontalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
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

export function SalaryTableActions({ fieldList, staffList, option }) {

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
          <TableRow key={index}>
            <TableCell className="font-medium">{data.employ_id}</TableCell>
            <TableCell>{data.full_name}</TableCell>
            <TableCell>{data.employment_type}</TableCell>
            <TableCell>{DateTime.fromFormat(data.join_date, "yyyy-MM-dd HH:mm:ss", { zone: "Asia/Kolkata" }).toFormat("hh:mm a")}</TableCell>
            <TableCell>{data.salary_type}</TableCell>
            <TableCell>{data.ammount}</TableCell>
           
            <TableCell >{data.status ? <Badge className={"text-normal"} >Paid</Badge> : <Badge variant="destructive" className={"bg-red-400 text-white"}>Unpaid</Badge>}</TableCell>


            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="size-8"><MoreHorizontalIcon /><span className="sr-only">Open menu</span></Button>} />
                <DropdownMenuContent align="end">
                  {option.map((item) => {
                    return (
                      <DropdownMenuItem
                        key={item.id}
                        disabled={data.status}
                        className={data.status? "text-white cursor-pointer bg-green-600" : "cursor-pointer"}
                      >
                        {item.label}
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>


          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
