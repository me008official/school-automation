"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function Step({ step }) {
    const steps = [
        { id: 1, label: "Personal Details" },
        { id: 2, label: "Subject Details" },
        { id: 3, label: "Document Details" }
    ]

    return (
        <div className="w-full flex justify-center py-8">
            <div className="w-full max-w-[600px] flex">

                {steps.map((item, index) => (
                    <div
                        key={item.id}
                        className="flex items-center flex-1 last:flex-none"
                    >
                        {/* Step content */}
                        <div className="flex flex-col items-center">
                            <Avatar className={`border-2 ${
                                step >= item.id
                                    ? "border-primary"
                                    : "border-gray-500"
                            }`}>
                                <AvatarFallback className={`${
                                    step >= item.id
                                        ? "bg-primary text-white"
                                        : "bg-gray-500 text-white"
                                }`}>
                                    {item.id}
                                </AvatarFallback>
                            </Avatar>

                            <h4 className="mt-2 text-center text-xs sm:text-sm font-medium whitespace-nowrap">
                                {item.label}
                            </h4>
                        </div>

                        {/* Connecting line */}
                        {index !== steps.length - 1 && (
                            <div className={`flex-1 border-t-2 min-w-4 mb-6 ${
                                step > item.id
                                    ? "border-primary"
                                    : "border-gray-500"
                            }`} />
                        )}
                    </div>
                ))}

            </div>
        </div>
    )
}