import { Eye } from "lucide-react"

export default function VisitCounter() {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-muted-fg">
      <Eye size={14} />
      <img
        src={`https://hits.seeyoufarm.com/api/count/incr/badge.svg?url=${encodeURIComponent("https://github.com/jinhu98216/myblog")}&count_bg=%23C2762E&title_bg=%23555555&title=visits&edge_flat=false`}
        alt="visit counter"
        className="inline-block h-5"
        loading="lazy"
      />
    </span>
  )
}
