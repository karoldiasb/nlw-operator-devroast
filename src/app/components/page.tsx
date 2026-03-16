import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CodeBlock } from "@/components/ui/code-block";
import { CodeWindow } from "@/components/ui/code-window";
import { DiffLine } from "@/components/ui/diff-line";
import { TableCell, TableRow } from "@/components/ui/table-row";
import { ToggleDemo } from "./_toggle-demo";

const sampleCode = `function roastCode(code: string) {
  const issues = analyze(code);
  const score = calculateScore(issues);

  if (score > 8) {
    return "Your code is clean. Suspicious.";
  }

  return generateRoast(issues);
}`;

export default function ComponentsPage() {
  return (
    <div className="p-12">
      <h1 className="mb-2 text-2xl font-bold">
        <span className="text-accent-green">{"// "}</span>
        component_library
      </h1>
      <p className="mb-12 text-sm text-text-secondary">
        Todos os componentes UI e suas variantes.
      </p>

      {/* Button */}
      <section className="mb-16">
        <h2 className="mb-6 text-sm font-bold">
          <span className="text-accent-green">{"// "}</span>
          button
        </h2>

        <div className="mb-8">
          <p className="mb-3 text-caption text-text-secondary">variant</p>
          <div className="flex items-center gap-4">
            <Button variant="primary">$ roast_my_code</Button>
            <Button variant="secondary">$ share_roast</Button>
            <Button variant="ghost">$ view_all &gt;&gt;</Button>
          </div>
        </div>

        <div className="mb-8">
          <p className="mb-3 text-caption text-text-secondary">size</p>
          <div className="flex items-center gap-4">
            <Button size="sm">small</Button>
            <Button size="md">medium</Button>
            <Button size="lg">large</Button>
          </div>
        </div>

        <div>
          <p className="mb-3 text-caption text-text-secondary">disabled</p>
          <div className="flex items-center gap-4">
            <Button variant="primary" disabled>
              primary disabled
            </Button>
            <Button variant="secondary" disabled>
              secondary disabled
            </Button>
            <Button variant="ghost" disabled>
              ghost disabled
            </Button>
          </div>
        </div>
      </section>

      {/* Toggle */}
      <section className="mb-16">
        <h2 className="mb-6 text-sm font-bold">
          <span className="text-accent-green">{"// "}</span>
          toggle
        </h2>
        <ToggleDemo />
      </section>

      {/* Badge */}
      <section className="mb-16">
        <h2 className="mb-6 text-sm font-bold">
          <span className="text-accent-green">{"// "}</span>
          badge
        </h2>

        <div className="flex items-center gap-6">
          <Badge severity="critical" label="critical_issue" />
          <Badge severity="warning" label="needs_attention" />
          <Badge severity="good" label="looking_good" />
        </div>
      </section>

      {/* CodeBlock + CodeWindow */}
      <section className="mb-16">
        <h2 className="mb-6 text-sm font-bold">
          <span className="text-accent-green">{"// "}</span>
          code_block + code_window
        </h2>

        <div className="flex flex-col gap-8">
          <div>
            <p className="mb-3 text-caption text-text-secondary">
              code_window + code_block (composicao)
            </p>
            <CodeWindow filename="roast.ts" className="max-w-[560px]">
              <CodeBlock code={sampleCode} lang="typescript" />
            </CodeWindow>
          </div>

          <div>
            <p className="mb-3 text-caption text-text-secondary">
              code_block (sem chrome)
            </p>
            <CodeBlock
              code={`const score = 3.5;\nconsole.log("ouch");`}
              lang="typescript"
              className="max-w-[560px]"
            />
          </div>
        </div>
      </section>

      {/* Card */}
      <section className="mb-16">
        <h2 className="mb-6 text-sm font-bold">
          <span className="text-accent-green">{"// "}</span>
          card
        </h2>

        <div className="flex flex-col gap-6 max-w-[480px]">
          <Card>
            <Badge severity="critical" label="critical" />
            <p className="text-body text-text-primary">
              using var instead of const/let
            </p>
            <p className="text-caption leading-6 text-text-secondary">
              the var keyword is function-scoped rather than block-scoped, which
              can lead to unexpected behavior and bugs. modern javascript uses
              const for immutable bindings and let for mutable ones.
            </p>
          </Card>

          <Card>
            <Badge severity="warning" label="warning" />
            <p className="text-body text-text-primary">
              missing error handling in async function
            </p>
            <p className="text-caption leading-6 text-text-secondary">
              async functions should wrap await calls in try/catch blocks to
              handle potential rejections gracefully.
            </p>
          </Card>

          <Card>
            <Badge severity="good" label="good" />
            <p className="text-body text-text-primary">
              consistent naming conventions
            </p>
            <p className="text-caption leading-6 text-text-secondary">
              the codebase follows camelCase for variables and PascalCase for
              components throughout. well done.
            </p>
          </Card>
        </div>
      </section>

      {/* DiffLine */}
      <section className="mb-16">
        <h2 className="mb-6 text-sm font-bold">
          <span className="text-accent-green">{"// "}</span>
          diff_line
        </h2>

        <div className="flex max-w-[560px] flex-col">
          <DiffLine type="removed" code="var total = 0;" />
          <DiffLine type="added" code="const total = 0;" />
          <DiffLine
            type="context"
            code="for (let i = 0; i < items.length; i++) {"
          />
        </div>
      </section>

      {/* TableRow */}
      <section className="mb-16">
        <h2 className="mb-6 text-sm font-bold">
          <span className="text-accent-green">{"// "}</span>
          table_row
        </h2>

        <div className="flex max-w-[720px] flex-col">
          <TableRow>
            <TableCell width={40}>
              <span className="text-body text-text-tertiary">#1</span>
            </TableCell>
            <TableCell width={60}>
              <span className="text-body font-bold text-accent-red">2.1</span>
            </TableCell>
            <TableCell grow>
              <span className="truncate text-caption text-text-secondary">
                function calculateTotal(items) {"{ "}var total = 0; ...
              </span>
            </TableCell>
            <TableCell width={100}>
              <span className="text-caption text-text-tertiary">
                javascript
              </span>
            </TableCell>
          </TableRow>

          <TableRow>
            <TableCell width={40}>
              <span className="text-body text-text-tertiary">#2</span>
            </TableCell>
            <TableCell width={60}>
              <span className="text-body font-bold text-accent-amber">5.4</span>
            </TableCell>
            <TableCell grow>
              <span className="truncate text-caption text-text-secondary">
                async function fetchData() {"{ "}const res = await ...
              </span>
            </TableCell>
            <TableCell width={100}>
              <span className="text-caption text-text-tertiary">
                typescript
              </span>
            </TableCell>
          </TableRow>

          <TableRow>
            <TableCell width={40}>
              <span className="text-body text-text-tertiary">#3</span>
            </TableCell>
            <TableCell width={60}>
              <span className="text-body font-bold text-accent-green">8.7</span>
            </TableCell>
            <TableCell grow>
              <span className="truncate text-caption text-text-secondary">
                const handler = (req, res) =&gt; {"{ "}validate(req) ...
              </span>
            </TableCell>
            <TableCell width={100}>
              <span className="text-caption text-text-tertiary">
                javascript
              </span>
            </TableCell>
          </TableRow>
        </div>
      </section>
    </div>
  );
}
