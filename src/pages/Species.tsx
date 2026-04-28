import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PENGUINS } from "@/data/penguins";

const Species = () => {
  return (
    <div className="container py-12 md:py-16">
      <header className="max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold">Species Dataset</h1>
        <p className="mt-3 text-muted-foreground">
          A quick-reference list of penguin species with their key physical attributes.
        </p>
      </header>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PENGUINS.map((p) => (
          <Card key={p.id} className="p-6 rounded-2xl hover:shadow-card transition-smooth">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold">{p.name}</h2>
                <p className="text-xs italic text-muted-foreground">{p.scientific}</p>
              </div>
              <span className="text-2xl" aria-hidden>{p.emoji}</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Badge variant="secondary" className="rounded-full capitalize">{p.size}</Badge>
              <Badge variant="secondary" className="rounded-full">
                {p.heightCm[0]}–{p.heightCm[1]} cm
              </Badge>
              <Badge variant="secondary" className="rounded-full">
                {p.weightKg[0]}–{p.weightKg[1]} kg
              </Badge>
            </div>

            <dl className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Beak</dt>
                <dd className="font-medium text-right capitalize">{p.beak.replace(/-/g, " ")}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Flipper</dt>
                <dd className="font-medium text-right capitalize">{p.flipper}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Pattern</dt>
                <dd className="font-medium text-right capitalize">{p.pattern.replace(/-/g, " ")}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Habitat</dt>
                <dd className="font-medium text-right">{p.habitat}</dd>
              </div>
            </dl>

            <p className="mt-5 text-sm text-muted-foreground border-t border-border pt-4">
              {p.funFact}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Species;
