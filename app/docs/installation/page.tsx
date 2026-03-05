import { CodeBlock } from "@/components/ui/docs/code-block"

const installBlock = `npx shadcn@latest init
npx shadcn@latest add button separator scroll-area`

const usageBlock = `import { Button } from "@/components/ui/button"

export default function Example() {
  return <Button>Save changes</Button>
}`

export default function InstallationPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Installation</h1>
        <p className="max-w-2xl text-muted-foreground">
          Install the CLI, generate components, and keep each primitive in your own repository for full control.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">CLI</h2>
        <CodeBlock code={installBlock} language="bash" />
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">Usage</h2>
        <CodeBlock code={usageBlock} language="tsx" />
      </section>
    </div>
  )
}
