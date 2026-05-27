import { Link } from "react-router-dom"
import Container from "@/components/ui/Container"

export default function NotFoundPage() {
  return (
    <Container size="narrow" className="py-24 text-center">
      <h1 className="text-6xl font-bold text-accent mb-4">404</h1>
      <p className="text-xl text-foreground-secondary mb-8">Page not found</p>
      <Link to="/" className="text-accent hover:text-accent-hover transition-colors underline underline-offset-4">
        Back to home
      </Link>
    </Container>
  )
}
