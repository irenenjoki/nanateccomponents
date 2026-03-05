import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl items-center justify-center px-4">
      <section className="space-y-6 text-center">
        <h1 className="text-5xl font-bold tracking-tight">my-ui docs</h1>
        <p className="max-w-xl text-muted-foreground">
          Build your own shadcn-style component library and documentation with copyable examples.
        </p>
        <Button asChild size="lg">
          <Link href="/docs/introduction">Open documentation</Link>
        </Button>
      </section>
    </main>
  )
}
