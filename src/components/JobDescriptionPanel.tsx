"use client";

import { Sparkles, BarChart3, Loader2, Zap } from "lucide-react";
import { useState } from "react";

interface Analysis {
  matchScore: number;
  strongMatches: string[];
  missingKeywords: string[];
  suggestions: string[];
  roleFocus: string;
}

interface JobDescriptionPanelProps {
  apiKey: string;
  resume: string;
  onTailoredResume: (latex: string) => void;
}

export default function JobDescriptionPanel({
  apiKey,
  resume,
  onTailoredResume,
}: JobDescriptionPanelProps) {
  const [jd, setJd] = useState("");
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [tailoring, setTailoring] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!jd.trim() || !apiKey) return;
    setAnalyzing(true);
    setError("");
    setAnalysis(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, jobDescription: jd, apiKey }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setAnalysis(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Analysis failed");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleTailor = async () => {
    if (!jd.trim() || !apiKey) return;
    setTailoring(true);
    setError("");

    try {
      const res = await fetch("/api/tailor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, jobDescription: jd, apiKey }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      onTailoredResume(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Tailoring failed");
    } finally {
      setTailoring(false);
    }
  };

  const scoreColor = (score: number) => {
    if (score >= 75) return "text-green-600 bg-green-50 border-green-200";
    if (score >= 50) return "text-yellow-600 bg-yellow-50 border-yellow-200";
    return "text-red-600 bg-red-50 border-red-200";
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Paste Job Description
          </label>
          <textarea
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            placeholder="Paste the full job description here..."
            className="w-full h-40 px-3 py-2.5 text-sm border border-border rounded-lg bg-muted/30 focus:outline-none focus:ring-2 focus:ring-ring/30 resize-none scrollbar-thin"
          />
        </div>

        {!apiKey && (
          <div className="text-xs text-warning bg-yellow-50 border border-yellow-200 rounded-lg px-3 py-2">
            Add your OpenAI API key in the header to enable AI features.
          </div>
        )}

        <div className="flex gap-2">
          <button
            onClick={handleAnalyze}
            disabled={!jd.trim() || !apiKey || analyzing}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-muted hover:bg-muted/80 text-foreground rounded-lg border border-border disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {analyzing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <BarChart3 className="w-4 h-4" />
            )}
            Analyze Match
          </button>
          <button
            onClick={handleTailor}
            disabled={!jd.trim() || !apiKey || tailoring}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-primary hover:bg-primary/90 text-white rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {tailoring ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            Tailor Resume
          </button>
        </div>

        {error && (
          <div className="text-sm text-destructive bg-red-50 border border-red-200 rounded-lg px-3 py-2 animate-slide-up">
            {error}
          </div>
        )}

        {analysis && (
          <div className="space-y-3 animate-slide-up">
            <div
              className={`flex items-center justify-between p-3 rounded-lg border ${scoreColor(analysis.matchScore)}`}
            >
              <span className="text-sm font-medium">Match Score</span>
              <span className="text-2xl font-bold">
                {analysis.matchScore}%
              </span>
            </div>

            <div className="text-xs text-muted-foreground bg-muted/50 rounded-lg px-3 py-2">
              <span className="font-medium text-foreground">Role Focus:</span>{" "}
              {analysis.roleFocus}
            </div>

            {analysis.strongMatches.length > 0 && (
              <div>
                <h4 className="text-xs font-medium text-foreground mb-1.5 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-green-500" />
                  Strong Matches
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.strongMatches.map((kw) => (
                    <span
                      key={kw}
                      className="px-2 py-0.5 text-xs bg-green-50 text-green-700 rounded-full border border-green-200"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {analysis.missingKeywords.length > 0 && (
              <div>
                <h4 className="text-xs font-medium text-foreground mb-1.5">
                  Missing Keywords
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.missingKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-2 py-0.5 text-xs bg-red-50 text-red-700 rounded-full border border-red-200"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {analysis.suggestions.length > 0 && (
              <div>
                <h4 className="text-xs font-medium text-foreground mb-1.5">
                  Suggestions
                </h4>
                <ul className="space-y-1">
                  {analysis.suggestions.map((s, i) => (
                    <li
                      key={i}
                      className="text-xs text-muted-foreground pl-3 relative before:content-['→'] before:absolute before:left-0 before:text-primary"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
