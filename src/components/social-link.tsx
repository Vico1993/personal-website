import { ReactElement } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function SocialLink({ icon, label, link }: SocialLinkProps) {
    if (!link)
        return (
            <span className="flex items-center gap-2">
                {icon} {label}
            </span>
        )

    return (
        <span className="flex">
            <Button
                variant="link"
                asChild
                className={cn(
                    "h-auto p-0 text-base font-normal text-[#D1D5DB] hover:text-brand hover:no-underline"
                )}
            >
                <a href={link} target="_blank" rel="noopener noreferrer">
                    {icon} {label}
                </a>
            </Button>
        </span>
    )
}

interface SocialLinkProps {
    icon: ReactElement
    label: string
    link?: string
}
