import { cn } from "@/lib/utils"

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "card" | "image"
}

export default function Skeleton({ variant = "text", className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-muted",
        variant === "text" && "h-4 w-3/4",
        variant === "card" && "h-48 w-full rounded-lg",
        variant === "image" && "h-64 w-full rounded-lg",
        className
      )}
      {...props}
    />
  )
}
