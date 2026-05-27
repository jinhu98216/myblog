import { cn } from "@/lib/utils"
import { Link } from "react-router-dom"

interface TagProps {
  name: string
  count?: number
  variant?: "tech" | "life" | "default"
  to?: string
  onClick?: () => void
  active?: boolean
}

export default function Tag({ name, count, variant = "default", to, onClick, active }: TagProps) {
  const baseClass = cn(
    "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors",
    variant === "tech" && "bg-tag-tech text-foreground-secondary",
    variant === "life" && "bg-tag-life text-foreground-secondary",
    variant === "default" && "bg-muted text-muted-fg",
    active && "ring-2 ring-accent ring-offset-1 ring-offset-background",
  )

  if (to) {
    return (
      <Link to={to} className={cn(baseClass, "hover:opacity-80")}>
        #{name}
        {count !== undefined && <span className="text-muted-fg ml-0.5">{count}</span>}
      </Link>
    )
  }

  return (
    <button onClick={onClick} className={cn(baseClass, "hover:opacity-80 cursor-pointer")}>
      #{name}
      {count !== undefined && <span className="text-muted-fg ml-0.5">{count}</span>}
    </button>
  )
}
