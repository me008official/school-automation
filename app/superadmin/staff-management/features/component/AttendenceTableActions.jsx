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

export function AttendenceTableActions({ fieldList, staffList, option }) {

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
            <TableCell>{DateTime.fromFormat(data.join_time, "yyyy-MM-dd HH:mm:ss", { zone: "Asia/Kolkata" }).toFormat("hh:mm a")}</TableCell>
            <TableCell >{data.present ? <Badge className={"text-normal"} >Presnet</Badge> : <Badge variant="destructive" className={"bg-red-400 text-white"}>Absent</Badge>}</TableCell>


            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="size-8"><MoreHorizontalIcon /><span className="sr-only">Open menu</span></Button>} />
                <DropdownMenuContent align="end">
                  {option.map((item) => {
                    const isDisabled =
                      item.id === 1
                        ? Boolean(data?.present)   // Present: disable when already present (true)
                        : !data?.present;          // Absent: disable when already absent (false)

                    return (
                      <DropdownMenuItem
                        key={item.id}
                        disabled={isDisabled}
                        className={item.id === 2 ? "text-red-600 cursor-pointer" : "cursor-pointer"}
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
