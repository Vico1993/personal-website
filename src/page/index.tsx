import { ReactElement, ReactNode } from "react"
import { X, Github, Linkedin, Mail } from "lucide-react"
import { SocialLink } from "@/components/social-link"
import { Card, CardContent, CardFooter } from "@/components/ui/card"

const descriptionLines: ReactElement[] = [
    <>
        I&apos;m a <b className="text-brand">lead developer</b> on an innovation
        team at Zendesk, based in <b className="text-brand">Montréal</b>.
    </>,
    <>
        I moved here from France with little more than curiosity and a language
        to learn.
    </>,
    <>
        Outside work, I <b className="text-brand">build things</b>: side
        projects, <span className="whitespace-nowrap">e-commerce</span>, and AI
        tools that run my day.
    </>,
]

function CommandLine({
    children,
    className,
}: {
    children?: ReactNode
    className?: string
}) {
    return (
        <p className={className}>
            <span className="text-brand">$</span> {children}
        </p>
    )
}

export function IndexPage() {
    const currentYear = new Date().getFullYear()

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <Card className="font-mono w-full max-w-2xl overflow-hidden rounded-lg border-[#1F2937] bg-[#111827] text-[#D1D5DB] shadow-lg shadow-black/30">
                <div className="relative flex items-center bg-[#1F2937] px-4 py-3">
                    <div className="flex gap-1.5" aria-hidden="true">
                        <span className="h-3 w-3 rounded-full bg-[#EF4444]" />
                        <span className="h-3 w-3 rounded-full bg-[#EAB308]" />
                        <span className="h-3 w-3 rounded-full bg-[#22C55E]" />
                    </div>
                    <span className="absolute inset-x-0 text-center text-sm">
                        victor@montreal: ~
                    </span>
                </div>
                <CardContent className="space-y-6 pt-6">
                    <div className="space-y-2">
                        <CommandLine>whoami</CommandLine>
                        <h1 className="text-[30px] font-bold leading-tight text-white">
                            Victor Piolin
                        </h1>
                    </div>
                    <div className="space-y-2.5">
                        <CommandLine>cat about.txt</CommandLine>
                        {descriptionLines.map((line, index) => (
                            <p key={`line-${index}`} className="text-xl">
                                {line}
                            </p>
                        ))}
                    </div>
                    <div className="space-y-3">
                        <CommandLine>ls links</CommandLine>
                        <SocialLink
                            icon={
                                <X className="inline-block align-text-top text-brand" />
                            }
                            link="https://twitter.com/VPiolin"
                            label="@VPiolin"
                        />
                        <SocialLink
                            icon={
                                <Github className="inline-block align-text-top text-brand" />
                            }
                            link="https://github.com/Vico1993"
                            label="@Vico1993"
                        />
                        <SocialLink
                            icon={
                                <Linkedin className="inline-block align-text-top text-brand" />
                            }
                            link="https://www.linkedin.com/in/victor-piolin-77322091/"
                            label="@VPiolin"
                        />
                        <SocialLink
                            icon={
                                <Mail
                                    className="inline-block align-text-top text-brand"
                                    size={16}
                                />
                            }
                            link=""
                            label="victor.piolin@gmail.com"
                        />
                        <CommandLine className="!mt-6">
                            <span
                                className="inline-block h-5 w-2.5 animate-blink bg-brand align-text-bottom motion-reduce:animate-none"
                                aria-hidden="true"
                            />
                        </CommandLine>
                    </div>
                </CardContent>
                <CardFooter>
                    <p className="text-sm text-[#6B7280]">
                        © {currentYear}{" "}
                        <span className="text-brand">Victor Piolin</span>
                    </p>
                </CardFooter>
            </Card>
        </div>
    )
}
