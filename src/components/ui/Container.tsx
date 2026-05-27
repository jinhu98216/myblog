import { cn } from "@/lib/utils"

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "full" | "prose" | "narrow"
}

export default function Container({ size = "full", className, children, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        size === "full" && "max-w-5xl",
        size === "prose" && "max-w-prose-tech",
        size === "narrow" && "max-w-prose-life",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
