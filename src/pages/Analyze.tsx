import { useState, useCallback } from "react";
import { Sparkles, ArrowLeft, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import FileUploadZone from "@/components/FileUploadZone";
import SkillResultsPanel from "@/components/SkillResultsPanel";
import { analyzeSkillGap, getAvailableRoles, getRoleDescription, type AnalysisResult } from "@/lib/skillAnalyzer";

const Analyze = () => {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [pasteText, setPasteText] = useState("");
  const [selectedRole, setSelectedRole] = useState("Full-Stack Developer");
  const navigate = useNavigate();

  const roles = getAvailableRoles();

  const runAnalysis = useCallback((text: string) => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const analysis = analyzeSkillGap(text, selectedRole);
      setResult(analysis);
      setIsAnalyzing(false);
    }, 1500);
  }, [selectedRole]);

  const handleReset = () => {
    setResult(null);
    setPasteText("");
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-purple-600/8 rounded-full blur-[100px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0a0a0f]/70 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-white/50 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm hidden sm:inline">Home</span>
          </button>
          <div className="w-px h-5 bg-white/10 mx-1" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-lg font-semibold text-white">Skill Gap Analyzer</h1>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-10 max-w-4xl mx-auto px-6 py-10">
        {!result ? (
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                Discover your skill gaps
              </h2>
              <p className="text-white/40 max-w-lg mx-auto text-lg">
                Upload your resume or paste your skills below. We'll compare them against industry standards and generate a personalized learning path.
              </p>
            </div>

            {/* Role Selector */}
            <div className="max-w-md mx-auto">
              <label className="block text-sm font-medium text-white/50 mb-2">Target Role</label>
              <div className="relative">
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full appearance-none p-3 pr-10 rounded-xl bg-white/[0.05] border border-white/[0.1] text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all cursor-pointer"
                >
                  {roles.map((role) => (
                    <option key={role} value={role} className="bg-[#1a1a2e] text-white">
                      {role}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
              </div>
              <p className="text-xs text-white/30 mt-1.5">{getRoleDescription(selectedRole)}</p>
            </div>

            <FileUploadZone onFileContent={runAnalysis} isAnalyzing={isAnalyzing} />

            {!isAnalyzing && (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-white/[0.06]" />
                  <span className="text-xs text-white/30 font-medium tracking-wider">OR PASTE YOUR SKILLS</span>
                  <div className="flex-1 h-px bg-white/[0.06]" />
                </div>
                <textarea
                  className="w-full h-36 p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/30 placeholder:text-white/20 transition-all"
                  placeholder="e.g. Python, React, Machine Learning, Docker, SQL, Agile, TensorFlow, Kubernetes, AWS..."
                  value={pasteText}
                  onChange={(e) => setPasteText(e.target.value)}
                />
                <Button
                  className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white border-0 shadow-lg shadow-violet-500/20 transition-all duration-300 hover:shadow-violet-500/30 py-6 rounded-xl text-base"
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

export default Analyze;
