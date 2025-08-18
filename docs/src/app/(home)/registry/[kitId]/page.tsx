import { Badge } from "@/components/badge";
import { Separator } from "@/components/separator";
import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "fumadocs-ui/components/ui/collapsible";
import { CollapsibleControl } from "fumadocs-ui/layouts/docs-client";
import { MoveLeft } from "lucide-react";
import Link from "next/link";

export default async function Page({
  params,
}: {
  params: Promise<{ kitId: string }>;
}) {
  const { kitId } = await params;

  const response = await fetch(
    `https://raw.githubusercontent.com/kerwanp/sidekit/refs/heads/main/registry/${kitId}/sidekit.json`,
  );

  const text = await response.text();
  const kit = JSON.parse(text);

  return (
    <main className="container mx-auto py-12">
      <Link
        href="/registry"
        className="inline-flex mb-8 gap-3 items-center text-muted-foreground hover:text-white"
      >
        <MoveLeft size={20} />
        Back to kits
      </Link>
      <div>
        <h1 className="text-5xl font-bold mb-3">{kit.name} kit</h1>
        <p className="text-muted-foreground mb-6">{kit.description}</p>
        <div className="flex gap-2">
          <Badge>{kit.rules.length} rules</Badge>
          <Badge>{kit.rules.length} docs</Badge>
          <Badge>{kit.rules.length} mcps</Badge>
        </div>
      </div>
      <Separator className="my-8" />
      <div>
        <h2 className="text-2xl font-semibold mb-2">Documentation</h2>
        <p className="text-muted-foreground mb-4">
          By using this kit your coding agent will be able to retrieve the
          following documentation:
        </p>
        <Accordions type="single">
          {kit.rules
            .filter((rule) => rule.type === "documentation")
            .map((rule) => (
              <Accordion
                key={rule.id}
                value={rule.id}
                title={
                  <div>
                    {rule.name} -{" "}
                    <span className="text-muted-foreground">
                      {rule.description}
                    </span>
                  </div>
                }
              >
                <DynamicCodeBlock lang="md" code={rule.content} />
              </Accordion>
            ))}
        </Accordions>
      </div>
    </main>
  );
}
