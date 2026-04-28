import { useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, Loader2, RefreshCw } from "lucide-react";
import { mockClassifyImage, type PenguinSpecies } from "@/data/penguins";

type Result = { penguin: PenguinSpecies; confidence: number };

const Identify = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Result[] | null>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    setResults(null);
    setLoading(true);
    // Simulate processing
    setTimeout(() => {
      setResults(mockClassifyImage(file.name + file.size));
      setLoading(false);
    }, 900);
  };

  const reset = () => {
    setPreview(null);
    setResults(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="container py-12 md:py-16">
      <header className="max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold">Image Identification</h1>
        <p className="mt-3 text-muted-foreground">
          Upload a penguin photo and we'll provide a simulated species prediction with confidence scores.
          Images stay on your device.
        </p>
      </header>

      <div className="mt-10 grid lg:grid-cols-2 gap-8">
        <Card className="p-6 rounded-2xl">
          {!preview ? (
            <label
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const f = e.dataTransfer.files?.[0];
                if (f) handleFile(f);
              }}
              className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-2xl p-12 text-center cursor-pointer hover:bg-secondary transition-smooth"
            >
              <div className="h-14 w-14 rounded-2xl bg-accent flex items-center justify-center text-primary">
                <Upload className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-semibold">Drop an image or click to upload</h2>
              <p className="mt-1 text-sm text-muted-foreground">PNG, JPG, or WEBP — up to 10MB</p>
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFile(f);
                }}
              />
            </label>
          ) : (
            <div>
              <div className="rounded-2xl overflow-hidden bg-secondary">
                <img src={preview} alt="Uploaded penguin" className="w-full h-72 object-cover" />
              </div>
              <Button onClick={reset} variant="outline" className="mt-4 rounded-full">
                <RefreshCw className="h-4 w-4 mr-2" /> Try another image
              </Button>
            </div>
          )}
        </Card>

        <Card className="p-6 rounded-2xl">
          <h2 className="font-semibold">Prediction</h2>
          {!preview && (
            <p className="mt-2 text-sm text-muted-foreground">Upload an image to see results.</p>
          )}
          {loading && (
            <div className="mt-8 flex flex-col items-center text-muted-foreground">
              <Loader2 className="h-6 w-6 animate-spin" />
              <p className="mt-2 text-sm">Analyzing image…</p>
            </div>
          )}
          {results && (
            <div className="mt-5 space-y-5">
              {results.map((r, i) => (
                <div key={r.penguin.id}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold flex items-center gap-2">
                        {i === 0 && <span className="text-xs px-2 py-0.5 rounded-full bg-primary text-primary-foreground">Top match</span>}
                        {r.penguin.name}
                      </div>
                      <p className="text-xs italic text-muted-foreground">{r.penguin.scientific}</p>
                    </div>
                    <span className="text-sm font-semibold">{Math.round(r.confidence * 100)}%</span>
                  </div>
                  <Progress value={r.confidence * 100} className="mt-2 h-2" />
                  {i === 0 && (
                    <p className="text-sm text-muted-foreground mt-3">{r.penguin.funFact}</p>
                  )}
                </div>
              ))}
              <p className="text-xs text-muted-foreground border-t border-border pt-4">
                Note: Predictions are simulated for demonstration purposes.
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Identify;
