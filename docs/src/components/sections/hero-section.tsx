import Link from "next/link";
import { Button } from "../button";
import { ReleaseButton } from "../magic/release-button";
import { ArrowRight } from "lucide-react";
import { Install } from "../install";
import { AuroraText } from "../magic/aurora-text";

export const HeroSection = () => {
  return (
    <section className="grid grid-cols-2 gap-6 min-h-[60svh] items-center">
      <div>
        <ReleaseButton className="mb-6">Introducing Sidekit beta</ReleaseButton>
        <div className="mb-8">
          <h1 className="text-8xl font-bold">Sidekit</h1>
          <AuroraText className="text-4xl mb-4 font-mono">
            Boost your AI coding agent
          </AuroraText>
          <p className="text-gray-400">
            Sidekit is your AI coding agent toolkit. Automatically manage rules,
            guidelines, documentation and MCPs.
          </p>
        </div>
        <div className="flex gap-3">
          <Button size="lg" asChild>
            <Link href="/docs">
              Get started <ArrowRight />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/registry">Registry</Link>
          </Button>
        </div>
      </div>
      <div>
        <Install />
      </div>
    </section>
  );
};
