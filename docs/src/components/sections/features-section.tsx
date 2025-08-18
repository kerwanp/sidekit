import { BookOpenCheck, LucideIcon, Shield } from "lucide-react";
import { MagicCard } from "../magic/magic-card";
import { PropsWithChildren } from "react";

export const FeaturesSection = () => {
  return (
    <section className="grid grid-cols-4 gap-3">
      <FeatureCard
        Icon={Shield}
        title="Guidelines & Rules"
        subtitle="Control your agent"
      >
        Your coding agents rules are automatically managed. Use pre-defined
        guidelines and workflow from the global registry.
      </FeatureCard>
      <FeatureCard
        Icon={BookOpenCheck}
        title="Search MCP"
        subtitle="Provide context"
      >
        Your dependencies documentations are automatically available by your
        coding agents using the Sidekit MCP.
      </FeatureCard>
      <FeatureCard
        Icon={BookOpenCheck}
        title="Agnostic & deterministic"
        subtitle="With your favorite agent"
      >
        Sidekit manages rules and MCPs of any major coding agent (Claude Code,
        Cursor, Opencode, etc)
      </FeatureCard>
      <FeatureCard
        Icon={BookOpenCheck}
        title="Registry"
        subtitle="Over 500 available rules"
      >
        Work with a registry containing over 500 hand-written and battle-tested
        rules, guidelines and documentations.
      </FeatureCard>
    </section>
  );
};

const FeatureCard = ({
  title,
  subtitle,
  children,
  Icon,
}: PropsWithChildren<{
  title: string;
  subtitle: string;
  Icon: LucideIcon;
}>) => {
  return (
    <MagicCard className="p-6 rounded-md">
      <Icon className="mb-4" size={32} />
      <h2 className="text-muted-foreground text-sm font-semibold font-sans">
        {title}
      </h2>
      <div className="text-xl font-semibold mb-2 font-mono">{subtitle}</div>
      <p className="text-sm text-muted-foreground">{children}</p>
    </MagicCard>
  );
};
