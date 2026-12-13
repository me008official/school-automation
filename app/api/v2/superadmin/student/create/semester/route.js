import pool from "@/lib/db/db"
import { NextResponse } from "next/server"

export async function POST(request, response) {
    const { semname, acid, startMonth, endMonth } = await request.json()

    if (!semname && !acid && !startMonth && !endMonth) {
        return NextResponse.json({ message: "Please fill The Details" }, { status: 500 })
    }

    const findQuery = `SELECT * INTO semester `
    const [findreslut] = await pool.execute(findQuery)
    if (!findreslut) {
        return NextResponse.json({ message: "Database Error" }, { status: 500 })
    }


    const semId = `SEM-0000${findreslut[0].length}`
    const semcode= `SEM-${acid}`

    const query = `INSERT INTO semester (sem_id,sem_code,sem_name,ac_id,start,end) VALUE(?,?,?,?,?,?)`
    const[result] = await pool.execute(query,[semId,semcode,semname,acid,startMonth,endMonth])
    return NextResponse.json({ message: "Semester Genrate Succesfully" })
}