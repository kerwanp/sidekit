import { Badge } from "@/components/badge";
import { Separator } from "@/components/separator";
import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock";
import { MoveLeft } from "lucide-react";
import Link from "next/link";
import { loadSidekit } from "@sidekit/core";
import { ID } from "@sidekit/utils/id";

export default async function Page({
  params,
}: {
  params: Promise<{ kitId: string }>;
}) {
  const { kitId } = await params;

  const kit = await loadSidekit(new ID(kitId, "", "registry"));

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
          <Badge>{kit.docs.length} docs</Badge>
          <Badge>{Object.entries(kit.mcps).length} mcps</Badge>
        </div>
      </div>
      <Separator className="my-8" />
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Rules</h2>
        <p className="text-muted-foreground mb-4">
          By using this kit your coding agent will have the following rules:
        </p>
        <Accordions type="single">
          {kit.rules.map((rule) => (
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
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-2">Documentation</h2>
        <p className="text-muted-foreground mb-4">
          By using this kit your coding agent will be able to retrieve the
          following documentation:
        </p>
        <Accordions type="single">
          {kit.docs.map((rule) => (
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
      </section>
    </main>
  );
}
