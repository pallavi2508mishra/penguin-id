import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Sparkles, Image as ImageIcon, ListChecks, BookOpen } from "lucide-react";
import hero from "@/assets/hero-penguin.jpg";

const features = [
  {
    to: "/classify",
    icon: ListChecks,
    title: "Classify by Traits",
    desc: "Pick size, beak shape, flipper length and color patterns to find the species.",
  },
  {
    to: "/anatomy",
    icon: Sparkles,
    title: "Body Parts Explorer",
    desc: "Click on the beak, flippers, feet and feathers to see how they vary.",
  },
  {
    to: "/identify",
    icon: ImageIcon,
    title: "Image Identification",
    desc: "Upload a penguin photo and get a simulated species prediction.",
  },
  {
    to: "/species",
    icon: BookOpen,
    title: "Species Dataset",
    desc: "Browse a clean reference list of penguin species and key attributes.",
  },
];

const Home = () => {
  return (
    <>
      <section
        className="relative overflow-hidden"
        style={{ background: "var(--gradient-hero)" }}
      >
        <div className="container grid md:grid-cols-2 gap-10 items-center py-16 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-card/70 backdrop-blur px-3 py-1 text-xs font-medium text-primary border border-border">
              <Sparkles className="h-3.5 w-3.5" /> Student-friendly classification
            </span>
            <h1 className="mt-5 text-4xl md:text-6xl font-extrabold leading-tight">
              Discover and classify the world's penguins
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl">
              Identify penguin species using physical traits, an interactive anatomy explorer,
              or by uploading a photo. Simple, visual, and built for learning.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full">
                <Link to="/classify">
                  Start Classifying <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full">
                <Link to="/species">View Species</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div
              className="absolute -inset-6 rounded-[2rem] blur-2xl opacity-60"
              style={{ background: "var(--gradient-primary)" }}
              aria-hidden
            />
            <img
              src={hero}
              alt="Illustration of a penguin on icy terrain"
              width={1280}
              height={896}
              className="relative rounded-[2rem] shadow-card w-full h-auto"
            />
          </div>
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold">Three ways to identify</h2>
          <p className="mt-3 text-muted-foreground">
            Pick the path that fits how you want to learn — whether by traits, anatomy, or photos.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Link to={f.to} key={f.to} className="group">
              <Card className="h-full p-6 rounded-2xl border-border bg-card hover:shadow-card transition-smooth hover:-translate-y-1">
                <div className="h-11 w-11 rounded-xl bg-accent text-primary flex items-center justify-center mb-4">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-lg">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                <span className="mt-4 inline-flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-smooth">
                  Open <ArrowRight className="ml-1 h-4 w-4" />
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;
