import { cn } from "@/lib/utils"
import { Search } from "lucide-react"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: boolean
}

export default function Input({ icon, className, ...props }: InputProps) {
  return (
    <div className="relative">
      {icon && (
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-fg" size={16} />
      )}
      <input
        className={cn(
          "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground",
          "placeholder:text-muted-fg",
          "focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background",
          "transition-colors",
          icon && "pl-10",
          className
        )}
        {...props}
      />
    </div>
  )
}
