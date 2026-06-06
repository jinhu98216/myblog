import { useEffect, useState } from "react"
import { Eye } from "lucide-react"

export default function VisitCounter() {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading")

  useEffect(() => {
    const badgeUrl = `https://hits.seeyoufarm.com/api/count/incr/badge.svg?url=${encodeURIComponent("https://github.com/jinhu98216/myblog")}&count_bg=%23C2762E&title_bg=%23555555&title=visits&edge_flat=false`
    const img = new Image()
    img.src = badgeUrl
    img.onload = () => setStatus("loaded")
    img.onerror = () => setStatus("error")
  }, [])

  if (status === "error") {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm text-muted-fg">
        <Eye size={14} />
        <span className="text-xs">visits: tracking</span>
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-muted-fg">
      <Eye size={14} />
      {status === "loaded" ? (
        <img
          src={`https://hits.seeyoufarm.com/api/count/incr/badge.svg?url=${encodeURIComponent("https://github.com/jinhu98216/myblog")}&count_bg=%23C2762E&title_bg=%23555555&title=visits&edge_flat=false`}
          alt="visits"
          className="inline-block h-5"
        />
      ) : (
        <span className="inline-block w-16 h-5 bg-muted animate-pulse rounded" />
      )}
    </span>
  )
}
