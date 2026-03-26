import { useCallback, useState } from "react";
import { Upload, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FileUploadZoneProps {
  onFileContent: (text: string) => void;
  isAnalyzing: boolean;
}

const FileUploadZone = ({ onFileContent, isAnalyzing }: FileUploadZoneProps) => {
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFile = useCallback(async (file: File) => {
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      onFileContent(e.target?.result as string);
    };
    reader.readAsText(file);
  }, [onFileContent]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  return (
    <div
      className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
        dragActive
          ? "border-violet-500/50 bg-violet-500/5"
          : "border-white/[0.08] hover:border-violet-500/30 hover:bg-white/[0.02]"
      }`}
      onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
      onDragLeave={() => setDragActive(false)}
      onDrop={handleDrop}
    >
      {isAnalyzing ? (
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-14 h-14 rounded-full bg-violet-500/10 flex items-center justify-center">
              <Loader2 className="w-7 h-7 text-violet-400 animate-spin" />
            </div>
            <div className="absolute inset-0 rounded-full bg-violet-500/20 animate-ping" />
          </div>
          <div>
            <p className="text-sm font-medium text-white/60">Analyzing your skills...</p>
            <p className="text-xs text-white/25 mt-1">Comparing against 150+ industry standards</p>
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-col items-center gap-4">
            {fileName ? (
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <FileText className="w-7 h-7 text-emerald-400" />
              </div>
            ) : (
              <div className="w-14 h-14 rounded-full bg-white/[0.05] flex items-center justify-center group-hover:bg-violet-500/10 transition-colors">
                <Upload className="w-7 h-7 text-white/30" />
              </div>
            )}
            <div>
              <p className="text-base font-medium text-white/80">
                {fileName ? fileName : "Drop your resume here"}
              </p>
              <p className="text-sm text-white/30 mt-1">
                Supports .txt, .md, or paste text below
              </p>
            </div>
            <label>
              <Button
                variant="outline"
                size="sm"
                className="border-white/10 text-white/60 hover:bg-white/5 hover:text-white hover:border-white/20 transition-all"
                asChild
              >
                <span>Browse Files</span>
              </Button>
              <input
                type="file"
                className="hidden"
                accept=".txt,.md,.text,.csv"
                onChange={handleChange}
              />
            </label>
          </div>
        </>
      )}
    </div>
  );
};

export default FileUploadZone;
