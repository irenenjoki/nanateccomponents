import { CodeBlock } from "@/components/ui/docs/code-block"

const setupBlock = `git clone <your-repo>
cd nanateccomponents
npm install
npm run dev`

const addComponentBlock = `# 1) Create a new primitive file
# components/ui/button-group.tsx

# 2) Export/import it where needed
# 3) Add a preview section in:
# app/docs/components/page.tsx`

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
          You are setting up <strong>nanatec/ui</strong> as a local, source-owned component system. Nothing is locked behind an external UI package.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">Project Setup</h2>
        <CodeBlock code={setupBlock} language="bash" />
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">Add Components</h2>
        <p className="text-sm text-muted-foreground">
          Create or edit components directly in <code>components/ui</code>, then document examples in <code>app/docs/components/page.tsx</code>.
        </p>
        <CodeBlock code={addComponentBlock} language="bash" />
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">Example Usage </h2>
        <CodeBlock code={usageBlock} language="tsx" />
      </section>
    </div>
  )
}
