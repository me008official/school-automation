import { BadgeCheckIcon, ChevronRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "@/components/ui/item"

export function ClassItem() {
    return (
        <div className="flex w-full  flex-col gap-6">
            <Item variant="outline">
                <ItemContent>
                    <ItemTitle>Basic Item</ItemTitle>
                    <ItemDescription>
                        A simple item with title and description.
                    </ItemDescription>
                </ItemContent>
                <ItemActions>
                    <Button variant="outline" className={"cursor-pointer"} size="sm">
                        View
                    </Button>
                </ItemActions>
            </Item>
        </div>
    )
}
