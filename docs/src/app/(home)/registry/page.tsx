import { KitCard } from "@/components/kit-card";
import registry from "../../../../../registry/registry.json";

export default function Page() {
  console.log(registry);

  return (
    <main className="container mx-auto py-12">
      <div className="mb-8">
        <h1 className="text-5xl font-bold">Sidekit registry</h1>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {registry.kits.map((kit) => (
          <KitCard
            key={kit.id}
            id={kit.id}
            name={kit.name}
            description={kit.description}
            rulesCount={12}
            docsCount={27}
            presetsCount={4}
          />
        ))}
      </div>
    </main>
  );
}
