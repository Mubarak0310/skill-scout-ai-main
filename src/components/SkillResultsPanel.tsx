import type { AnalysisResult } from "@/lib/skillAnalyzer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, XCircle, BookOpen, ArrowRight, Lightbulb, Trophy, Target, ExternalLink, Gauge } from "lucide-react";
import MatchScoreRing from "./MatchScoreRing";

interface SkillResultsPanelProps {
  result: AnalysisResult;
  onReset: () => void;
}

const strengthColors = {
  beginner: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  intermediate: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  advanced: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

const strengthLabels = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

const SkillResultsPanel = ({ result, onReset }: SkillResultsPanelProps) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Match Scores */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col items-center gap-2 p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
          <MatchScoreRing score={result.matchScore} label="Overall" />
          <p className="text-sm text-white/40 mt-2">
            Matched <span className="font-semibold text-white">{result.matchedSkills.length}</span> of{" "}
            <span className="font-semibold text-white">{result.totalIndustrySkills}</span> industry skills
          </p>
        </div>
        <div className="flex flex-col items-center gap-2 p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
          <MatchScoreRing score={result.roleMatchScore} label="Role Fit" />
          <p className="text-sm text-white/40 mt-2">
            <span className="font-semibold text-violet-400">{result.targetRole}</span>
          </p>
          {result.roleDescription && (
            <p className="text-xs text-white/25 text-center">{result.roleDescription}</p>
          )}
        </div>
      </div>

      {/* AI Suggestions */}
      {result.suggestions.length > 0 && (
        <div className="p-6 rounded-2xl bg-gradient-to-br from-violet-500/5 to-purple-500/5 border border-violet-500/10">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-violet-400" />
            <h3 className="text-base font-semibold text-white">AI Suggestions</h3>
          </div>
          <div className="space-y-3">
            {result.suggestions.map((suggestion, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-violet-500/10 flex items-center justify-center mt-0.5">
                  <span className="text-[10px] font-bold text-violet-400">{i + 1}</span>
                </div>
                <p className="text-sm text-white/50 leading-relaxed">{suggestion}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Strengths */}
      {result.strengths.length > 0 && (
        <div className="p-6 rounded-2xl bg-emerald-500/[0.03] border border-emerald-500/10">
          <div className="flex items-center gap-2 mb-3">
            <Trophy className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-semibold text-white">Your Strongest Areas</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {result.strengths.map((s) => (
              <span key={s} className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Skills by Category */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Matched Skills */}
        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <h3 className="text-base font-semibold text-white">Your Skills ({result.matchedSkills.length})</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {result.skillDetails.length > 0 ? (
              result.skillDetails.map(skill => (
                <span
                  key={skill.name}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border capitalize ${strengthColors[skill.strength]}`}
                  title={`${strengthLabels[skill.strength]} - ${skill.category}`}
                >
                  {skill.name}
                  <span className="text-[9px] opacity-60">({strengthLabels[skill.strength][0]})</span>
                </span>
              ))
            ) : (
              <p className="text-sm text-white/30">No skills detected. Try adding more detail.</p>
            )}
          </div>
        </div>

        {/* Missing Skills */}
        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
          <div className="flex items-center gap-2 mb-4">
            <XCircle className="w-4 h-4 text-red-400" />
            <h3 className="text-base font-semibold text-white">Missing Skills ({result.missingSkills.length})</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {result.missingSkills.slice(0, 25).map(skill => (
              <span key={skill} className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/15 capitalize">
                {skill}
              </span>
            ))}
            {result.missingSkills.length > 25 && (
              <span className="text-xs text-white/30">+{result.missingSkills.length - 25} more</span>
            )}
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
        <div className="flex items-center gap-2 mb-5">
          <Gauge className="w-5 h-5 text-violet-400" />
          <h3 className="text-base font-semibold text-white">Skills by Category</h3>
        </div>
        <div className="space-y-4">
          {Object.entries(result.skillsByCategory).map(([category, { matched, missing }]) => {
            const total = matched.length + missing.length;
            const pct = total > 0 ? Math.round((matched.length / total) * 100) : 0;
            return (
              <div key={category}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium text-white/80">{category}</span>
                  <span className="text-white/30">{matched.length}/{total} · {pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/[0.05] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500 transition-all duration-1000 ease-out"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Learning Path */}
      {result.learningPath.length > 0 && (
        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
          <div className="flex items-center gap-2 mb-5">
            <BookOpen className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-semibold text-white">Recommended Learning Path</h3>
          </div>
          <div className="space-y-3">
            {result.learningPath.map((item, i) => (
              <div key={item.skill} className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.08] transition-all group">
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-violet-500/20 to-purple-500/20 flex items-center justify-center border border-violet-500/20">
                  <span className="text-xs font-bold text-violet-400">{i + 1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white">{item.title}</p>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-violet-500/10 text-violet-400 border border-violet-500/20 capitalize">
                      {item.skill}
                    </span>
                    <span className="text-xs text-white/25">{item.type}</span>
                    <span className="text-xs text-white/25">·</span>
                    <span className="text-xs text-white/25">{item.duration}</span>
                    <span className="text-xs text-white/25">·</span>
                    <span className="text-xs text-white/25">{item.platform}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      item.difficulty === "Beginner" ? "bg-emerald-500/10 text-emerald-400" :
                      item.difficulty === "Intermediate" ? "bg-blue-500/10 text-blue-400" :
                      "bg-amber-500/10 text-amber-400"
                    }`}>
                      {item.difficulty}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-white/10 flex-shrink-0 mt-1 group-hover:text-white/30 transition-colors" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reset */}
      <div className="text-center pt-4">
        <button
          onClick={onReset}
          className="text-sm text-violet-400 hover:text-violet-300 font-medium transition-colors"
        >
          ← Analyze another resume
        </button>
      </div>
    </div>
  );
};

export default SkillResultsPanel;
