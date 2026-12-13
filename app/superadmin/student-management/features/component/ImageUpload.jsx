
import { Button } from "@/components/ui/button"
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty"
import { CloudUpload } from "lucide-react"

export function ImageUpload() {
    return (
        <Empty className="border border-dashed bg-white">
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <CloudUpload />
                </EmptyMedia>
                <EmptyTitle>Upload Your Phisical Document Photo/PDF/DOC</EmptyTitle>
                <EmptyDescription>
                    Upload Your files to your cloud storage to Share Students.
                </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
                <Button variant="outline" size="sm">
                    Upload Files
                </Button>
            </EmptyContent>
        </Empty>
    )
}
