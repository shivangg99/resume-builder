"use client";

import { Send, Loader2, Wand2, Clock } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface TweakPanelProps {
  apiKey: string;
  resume: string;
  onTweakedResume: (latex: string) => void;
}

interface HistoryItem {
  prompt: string;
  timestamp: Date;
}

const QUICK_TWEAKS = [
  "Emphasize payments and fintech expertise more",
  "Make it more suitable for a startup PM role",
  "Highlight AI/ML and automation experience",
  "Focus on leadership and team management",
  "Optimize for an enterprise SaaS PM role",
  "Reduce to fit strictly within 1 page",
  "Add more quantitative metrics and numbers",
  "Make the summary more compelling and concise",
  "Emphasize cross-border and international experience",
  "Position more as a technical PM",
];

export default function TweakPanel({
  apiKey,
  resume,
  onTweakedResume,
}: TweakPanelProps) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 120) + "px";
    }
  }, [prompt]);

  const handleSubmit = async (tweakPrompt?: string) => {
    const p = tweakPrompt || prompt;
    if (!p.trim() || !apiKey) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/tweak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, prompt: p, apiKey }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      onTweakedResume(data.result);
      setHistory((prev) => [
        { prompt: p, timestamp: new Date() },
        ...prev,
      ]);
      setPrompt("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Tweak failed");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2 flex items-center gap-1.5">
            <Wand2 className="w-4 h-4 text-primary" />
            Quick Tweaks
          </label>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_TWEAKS.map((tweak) => (
              <button
                key={tweak}
                onClick={() => handleSubmit(tweak)}
                disabled={loading || !apiKey}
                className="px-2.5 py-1 text-xs bg-accent text-accent-foreground rounded-full hover:bg-primary hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {tweak}
              </button>
            ))}
          </div>
        </div>

        {!apiKey && (
          <div className="text-xs text-warning bg-yellow-50 border border-yellow-200 rounded-lg px-3 py-2">
            Add your OpenAI API key in the header to enable AI features.
          </div>
        )}

        {error && (
          <div className="text-sm text-destructive bg-red-50 border border-red-200 rounded-lg px-3 py-2 animate-slide-up">
            {error}
          </div>
        )}

        {history.length > 0 && (
          <div>
            <h4 className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              Recent Tweaks
            </h4>
            <div className="space-y-1.5">
              {history.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 text-xs text-muted-foreground bg-muted/50 rounded-lg px-3 py-2"
                >
                  <span className="text-primary mt-0.5">→</span>
                  <span>{item.prompt}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-border bg-muted/20">
        <div className="flex gap-2">
          <textarea
            ref={textareaRef}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder='e.g., "Emphasize my cross-border payments experience" or "Add a bullet about building internal AI tools"'
            className="flex-1 px-3 py-2.5 text-sm border border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-ring/30 resize-none min-h-[42px]"
            rows={1}
            disabled={loading}
          />
          <button
            onClick={() => handleSubmit()}
            disabled={!prompt.trim() || !apiKey || loading}
            className="px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-1.5 self-end"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>
        <p className="text-[11px] text-muted-foreground mt-1.5">
          Press Enter to send, Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}
