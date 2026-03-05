import { Button } from "@/components/ui/button"
import { CodeBlock } from "@/components/ui/docs/code-block"
import { ComponentDoc } from "@/components/ui/docs/component-doc"
import { ComponentPreview } from "@/components/ui/docs/component-preview"

const buttonExample = `import { Button } from "@/components/ui/button"

export function Example() {
  return <Button>Click me</Button>
}`

export default function IntroductionPage() {
  return (
    <>
      <header className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Introduction</h1>
        <p className="max-w-2xl text-muted-foreground">
          This project is the documentation site for <strong>nanatec/ui</strong>. Components are local, editable, and fully owned by Nanatec team.
        </p>
      </header>

      <ComponentDoc
        title="What This Tool Does"
        description="A local component workbench to preview, copy, and customize nanatec/ui primitives."
      >
        <div className="space-y-3 text-sm text-muted-foreground">
          <p>Use this docs site to test components before using them in production pages.</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>See live previews for each component variant.</li>
            <li>Open the <strong>Code</strong> tab to copy usage examples.</li>
            <li>Edit source in <code>components/ui</code> and refresh to see changes instantly.</li>
          </ul>
        </div>
      </ComponentDoc>

      <ComponentDoc
        title="How To Use It"
        description="Recommended flow for building and documenting components."
      >
        <div className="space-y-4">
          <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
            <li>Pick a component from the <code>Components</code> tab.</li>
            <li>Try it in <code>Preview</code>, then copy from <code>Code</code>.</li>
            <li>Paste usage into your app page and adjust props.</li>
            <li>If needed, edit the primitive in <code>components/ui</code>.</li>
            <li>Document your final pattern back in <code>app/docs/components/page.tsx</code>.</li>
          </ol>
          <CodeBlock
            language="bash"
            code={`# Start nanatec/ui docs locally
npm run dev

# Open:
# /docs/introduction
# /docs/components`}
          />
        </div>
      </ComponentDoc>
<h1 className="text-[24px] font-bold underline">Component Example</h1>
      <ComponentDoc
        title="Button"
        description="Buttons trigger actions and communicate hierarchy using variants."
      >
        <ComponentPreview code={buttonExample}>
          <div className="flex flex-wrap items-center gap-3">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
        </ComponentPreview>
      </ComponentDoc>
    </>
  )
}
