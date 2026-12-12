import { Container } from './ui/Container'

export function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <Container className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Riad Al Farhan</p>
        <p>Built with React, TypeScript and Tailwind CSS</p>
        <a href="#" className="rounded-sm underline-offset-4 transition-colors hover:text-fg hover:underline">
          Back to top
        </a>
      </Container>
    </footer>
  )
}
