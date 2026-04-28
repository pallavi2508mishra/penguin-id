import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { classifyByTraits, type Traits } from "@/data/penguins";
import { cn } from "@/lib/utils";

const options: Record<keyof Traits, { value: string; label: string }[]> = {
  size: [
    { value: "small", label: "Small (under 60cm)" },
    { value: "medium", label: "Medium (60–90cm)" },
    { value: "large", label: "Large (over 90cm)" },
  ],
  beak: [
    { value: "short-stout", label: "Short & stout" },
    { value: "long-slender", label: "Long & slender" },
    { value: "medium-orange", label: "Medium, orange" },
    { value: "medium-black", label: "Medium, black" },
  ],
  flipper: [
    { value: "short", label: "Short" },
    { value: "medium", label: "Medium" },
    { value: "long", label: "Long" },
  ],
  pattern: [
    { value: "white-belly-black-back", label: "White belly, black back" },
    { value: "chinstrap", label: "Black chinstrap line" },
    { value: "white-eye-patch", label: "White patch over eyes" },
    { value: "orange-neck-patch", label: "Orange ear/neck patches" },
  ],
};

const labels: Record<keyof Traits, string> = {
  size: "Body size",
  beak: "Beak shape",
  flipper: "Flipper length",
  pattern: "Color pattern",
};

const ClassifyTraits = () => {
  const [traits, setTraits] = useState<Traits>({});
  const results = useMemo(() => classifyByTraits(traits), [traits]);

  const update = (k: keyof Traits, v: string) => {
    setTraits((prev) => ({ ...prev, [k]: prev[k] === v ? undefined : (v as any) }));
  };

  return (
    <div className="container py-12 md:py-16">
      <header className="max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold">Classify by Traits</h1>
        <p className="mt-3 text-muted-foreground">
          Select the features you observed. We'll rank species by how well they match.
        </p>
      </header>

      <div className="mt-10 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {(Object.keys(options) as (keyof Traits)[]).map((key) => (
            <Card key={key} className="p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold">{labels[key]}</h2>
                {traits[key] && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setTraits((p) => ({ ...p, [key]: undefined }))}
                  >
                    Clear
                  </Button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {options[key].map((opt) => {
                  const active = traits[key] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => update(key, opt.value)}
                      className={cn(
                        "px-4 py-2 rounded-full border text-sm font-medium transition-smooth",
                        active
                          ? "bg-primary text-primary-foreground border-primary shadow-soft"
                          : "bg-card text-foreground border-border hover:bg-secondary"
                      )}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>

        <aside className="space-y-4">
          <Card className="p-6 rounded-2xl sticky top-24">
            <h2 className="font-semibold">Suggestions</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {results.length === 0
                ? "Pick at least one trait to see matches."
                : `Ranked by trait match.`}
            </p>
            <div className="mt-5 space-y-4">
              {results.slice(0, 5).map(({ penguin, score }) => (
                <div key={penguin.id}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{penguin.name}</span>
                    <span className="text-muted-foreground">{Math.round(score * 100)}%</span>
                  </div>
                  <Progress value={score * 100} className="mt-1 h-2" />
                  <p className="text-xs italic text-muted-foreground mt-1">{penguin.scientific}</p>
                </div>
              ))}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
};

export default ClassifyTraits;
