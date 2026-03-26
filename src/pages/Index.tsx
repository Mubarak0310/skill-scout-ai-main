import { useState, useCallback } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import FileUploadZone from "@/components/FileUploadZone";
import SkillResultsPanel from "@/components/SkillResultsPanel";
import { analyzeSkillGap, type AnalysisResult } from "@/lib/skillAnalyzer";

const Index = () => {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [pasteText, setPasteText] = useState("");

  const runAnalysis = useCallback((text: string) => {
    setIsAnalyzing(true);
    // Simulate processing delay for UX
    setTimeout(() => {
      const analysis = analyzeSkillGap(text);
      setResult(analysis);
      setIsAnalyzing(false);
    }, 1200);
  }, []);

  const handleReset = () => {
    setResult(null);
    setPasteText("");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </div>
          <h1 className="text-lg font-semibold text-foreground">Skill Gap Analyzer</h1>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-3xl mx-auto px-6 py-10">
        {!result ? (
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                Discover your skill gaps
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto">
                Upload your resume or paste your skills below. We'll compare them against industry standards and generate a personalized learning path.
              </p>
            </div>

            <FileUploadZone onFileContent={runAnalysis} isAnalyzing={isAnalyzing} />

            {!isAnalyzing && (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-border" />
                  <span className="text-xs text-muted-foreground font-medium">OR PASTE YOUR SKILLS</span>
                  <div className="flex-1 h-px bg-border" />
                </div>
                <textarea
                  className="w-full h-32 p-4 rounded-lg border border-border bg-card text-foreground text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
                  placeholder="e.g. Python, React, Machine Learning, Docker, SQL, Agile..."
                  value={pasteText}
                  onChange={(e) => setPasteText(e.target.value)}
                />
                <Button
                  className="w-full"
                  disabled={!pasteText.trim()}
                  onClick={() => runAnalysis(pasteText)}
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Analyze Skills
                </Button>
              </div>
            )}
          </div>
        ) : (
          <SkillResultsPanel result={result} onReset={handleReset} />
        )}
      </main>
    </div>
  );
};

export default Index;
