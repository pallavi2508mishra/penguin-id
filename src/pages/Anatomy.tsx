import { useState } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Part = "beak" | "flippers" | "feet" | "feathers";

const parts: Record<Part, { title: string; description: string; variations: { species: string; note: string }[] }> = {
  beak: {
    title: "Beak",
    description: "Penguin beaks vary by diet — fish-eaters tend to have longer beaks, while krill-eaters have shorter, stout ones.",
    variations: [
      { species: "Emperor / King", note: "Long, slender, slightly curved with orange-pink stripe." },
      { species: "Adelie", note: "Short and stout, mostly black with a reddish base." },
      { species: "Gentoo", note: "Medium length, bright orange-red." },
      { species: "Chinstrap", note: "Medium black beak, paired with the signature chin band." },
    ],
  },
  flippers: {
    title: "Flippers",
    description: "Modified wings used for swimming. Length and shape correlate with diving ability.",
    variations: [
      { species: "Emperor", note: "Long, narrow flippers built for deep dives." },
      { species: "Gentoo", note: "Long and powerful — fastest swimmers." },
      { species: "Rockhopper", note: "Short, stiff flippers for short bursts." },
    ],
  },
  feet: {
    title: "Feet",
    description: "Webbed feet act as rudders in water and traction on ice or rocks.",
    variations: [
      { species: "Emperor", note: "Large black webbed feet with thick pads against ice." },
      { species: "Gentoo", note: "Bright orange feet, very visible on land." },
      { species: "Rockhopper", note: "Strong claws for hopping over rocks." },
    ],
  },
  feathers: {
    title: "Feathers",
    description: "Dense, waterproof feathers provide insulation. Patterns help with camouflage and species identification.",
    variations: [
      { species: "Chinstrap", note: "White face crossed by a thin black 'chinstrap' line." },
      { species: "Adelie", note: "Solid black head with a white eye ring." },
      { species: "Gentoo", note: "White triangle-shaped patch above each eye." },
      { species: "Rockhopper", note: "Spiky yellow crest feathers above the eyes." },
    ],
  },
};

const Anatomy = () => {
  const [active, setActive] = useState<Part>("beak");
  const data = parts[active];

  return (
    <div className="container py-12 md:py-16">
      <header className="max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold">Body Parts Explorer</h1>
        <p className="mt-3 text-muted-foreground">
          Click a body part to learn how it differs across penguin species.
        </p>
      </header>

      <div className="mt-10 grid lg:grid-cols-2 gap-10 items-start">
        <Card className="p-8 rounded-3xl bg-gradient-to-b from-accent/40 to-card flex justify-center">
          <svg viewBox="0 0 300 420" className="w-full max-w-xs h-auto">
            {/* body */}
            <ellipse cx="150" cy="240" rx="90" ry="130" fill="hsl(215 35% 20%)" />
            <ellipse cx="150" cy="260" rx="60" ry="110" fill="hsl(0 0% 98%)" />
            {/* head */}
            <circle cx="150" cy="100" r="60" fill="hsl(215 35% 20%)" />
            {/* eye */}
            <circle cx="170" cy="90" r="5" fill="hsl(0 0% 100%)" />
            <circle cx="171" cy="91" r="2.5" fill="hsl(215 35% 18%)" />

            {/* beak */}
            <g
              onClick={() => setActive("beak")}
              className="cursor-pointer"
              style={{ transition: "transform .2s", transformOrigin: "200px 110px" }}
            >
              <polygon
                points="190,105 230,115 190,125"
                fill={active === "beak" ? "hsl(var(--primary))" : "hsl(25 90% 55%)"}
                stroke={active === "beak" ? "hsl(var(--primary))" : "transparent"}
                strokeWidth="3"
              />
            </g>

            {/* flippers */}
            <g onClick={() => setActive("flippers")} className="cursor-pointer">
              <ellipse
                cx="60" cy="240" rx="22" ry="80"
                fill={active === "flippers" ? "hsl(var(--primary))" : "hsl(215 35% 20%)"}
                transform="rotate(-15 60 240)"
              />
              <ellipse
                cx="240" cy="240" rx="22" ry="80"
                fill={active === "flippers" ? "hsl(var(--primary))" : "hsl(215 35% 20%)"}
                transform="rotate(15 240 240)"
              />
            </g>

            {/* feet */}
            <g onClick={() => setActive("feet")} className="cursor-pointer">
              <ellipse cx="120" cy="380" rx="28" ry="12"
                fill={active === "feet" ? "hsl(var(--primary))" : "hsl(25 90% 55%)"} />
              <ellipse cx="180" cy="380" rx="28" ry="12"
                fill={active === "feet" ? "hsl(var(--primary))" : "hsl(25 90% 55%)"} />
            </g>

            {/* feathers (belly highlight) */}
            <g onClick={() => setActive("feathers")} className="cursor-pointer">
              <ellipse
                cx="150" cy="260" rx="40" ry="80"
                fill="transparent"
                stroke={active === "feathers" ? "hsl(var(--primary))" : "transparent"}
                strokeWidth="3"
                strokeDasharray="5 5"
              />
              <text x="150" y="270" textAnchor="middle" fontSize="11" fill="hsl(var(--muted-foreground))">
                feathers
              </text>
            </g>
          </svg>
        </Card>

        <div>
          <div className="flex flex-wrap gap-2 mb-6">
            {(Object.keys(parts) as Part[]).map((p) => (
              <button
                key={p}
                onClick={() => setActive(p)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium border transition-smooth capitalize",
                  active === p
                    ? "bg-primary text-primary-foreground border-primary shadow-soft"
                    : "bg-card border-border hover:bg-secondary"
                )}
              >
                {p}
              </button>
            ))}
          </div>

          <Card className="p-6 rounded-2xl">
            <h2 className="text-2xl font-bold">{data.title}</h2>
            <p className="mt-2 text-muted-foreground">{data.description}</p>
            <div className="mt-5 space-y-3">
              {data.variations.map((v) => (
                <div key={v.species} className="rounded-xl bg-secondary p-4">
                  <div className="font-semibold text-sm">{v.species}</div>
                  <div className="text-sm text-muted-foreground mt-1">{v.note}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Anatomy;
