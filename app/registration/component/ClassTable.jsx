import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

const invoices = [
    {
        id: 1,
        class_id: "SC-1-2026-2027",
        class_code: "SC-1-NEW",
        subjects: [
            {
                id: 1,
                subjectCode: "F-1-C-1",
                subjectName: "First Language (Bengali)",
                subTheory: 90,
                subPractical: 10,
                subTotalMarks: 100,

            },
            {
                id: 2,
                subjectCode: "S-2-C-1",
                subjectName: "Secound Language (English)",
                subTheory: 90,
                subPractical: 10,
                subTotalMarks: 100,

            },
            {
                id: 3,
                subjectCode: "HS-1-C-1",
                subjectName: "Hindi (Sankskrit)",
                subTheory: 90,
                subPractical: 10,
                subTotalMarks: 100,

            },
            {
                id: 4,
                subjectCode: "H-1-C-1",
                subjectName: "History",
                subTheory: 90,
                subPractical: 10,
                subTotalMarks: 100,

            },
            {
                id: 5,
                subjectCode: "G-1-C-1",
                subjectName: "Geography",
                subTheory: 90,
                subPractical: 10,
                subTotalMarks: 100,

            },
            {
                id: 6,
                subjectCode: "P-1-C-1",
                subjectName: "Physics",
                subTheory: 90,
                subPractical: 10,
                subTotalMarks: 100,

            },
            {
                id: 7,
                subjectCode: "L-1-C-1",
                subjectName: "Life Sicence",
                subTheory: 90,
                subPractical: 10,
                subTotalMarks: 100,

            },
            {
                id: 8,
                subjectCode: "B-1-C-1",
                subjectName: "Biology",
                subTheory: 90,
                subPractical: 10,
                subTotalMarks: 100,

            }
        ]
    }
]

const seMister = [
    {
        id: 1,
        semisterId: "1ST-SEM-JAN-APR",
        semisterName: "FIRST SEMISTER",
        semTheoryMarks: 15,
        semPracMarks: 10,
        semTotalMarks: 25,
    },
    {
        id: 2,
        semisterId: "2ST-SEM-MAY-AUG",
        semisterName: "SECOUND SEMISTER",
        semTheoryMarks: 40,
        semPracMarks: 10,
        semTotalMarks: 50,
    },
    {
        id: 2,
        semisterId: "2ST-SEM-MAY-AUG",
        semisterName: "SECOUND SEMISTER",
        semTheoryMarks: 90,
        semPracMarks: 10,
        semTotalMarks: 100,
    }
]

export function ClassTable() {
    return (
        <Table>
            <TableCaption>A list of your recent invoices.</TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-[100px]">Invoice</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {invoices.map((invoice) => (
                    <TableRow key={invoice.invoice}>
                        <TableCell className="font-medium">{invoice.invoice}</TableCell>
                        <TableCell>{invoice.paymentStatus}</TableCell>
                        <TableCell>{invoice.paymentMethod}</TableCell>
                        <TableCell className="text-right">{invoice.totalAmount}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
            <TableFooter>
                <TableRow>
                    <TableCell colSpan={3}>Total</TableCell>
                    <TableCell className="text-right">$2,500.00</TableCell>
                </TableRow>
            </TableFooter>
        </Table>
    )
}
