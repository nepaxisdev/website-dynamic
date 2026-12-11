import { Button } from '@/frontend/components/Button'

export default function NotFound() {
  return (
    <section className="section not-found" data-theme="light">
      <div className="container stack">
        <span className="t-label c-accent">404</span>
        <h1 className="h-display">Page not found</h1>
        <p className="t-body-lg c-grey">The page you are looking for has moved or no longer exists.</p>
        <Button href="/" variant="black" icon="arrow-right-small">
          Back to home
        </Button>
      </div>
    </section>
  )
}
