"use client";

import {
  Copy,
  Download,
  RotateCcw,
  Check,
  Undo2,
  Redo2,
} from "lucide-react";
import { useState, useCallback } from "react";

interface LatexEditorProps {
  value: string;
  onChange: (value: string) => void;
  onReset: () => void;
  history: string[];
  historyIndex: number;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export default function LatexEditor({
  value,
  onChange,
  onReset,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
}: LatexEditorProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [value]);

  const handleDownload = useCallback(() => {
    const blob = new Blob([value], { type: "text/x-latex" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "resume.tex";
    a.click();
    URL.revokeObjectURL(url);
  }, [value]);

  const lineCount = value.split("\n").length;

  return (
    <div className="flex flex-col h-full bg-white rounded-xl border border-border overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-muted/30">
        <div className="flex items-center gap-3">
          <h2 className="text-sm font-semibold text-foreground">
            resume.tex
          </h2>
          <span className="text-xs text-muted-foreground">
            {lineCount} lines
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className="p-1.5 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors rounded-md hover:bg-muted"
            title="Undo"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            onClick={onRedo}
            disabled={!canRedo}
            className="p-1.5 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors rounded-md hover:bg-muted"
            title="Redo"
          >
            <Redo2 className="w-4 h-4" />
          </button>
          <div className="w-px h-4 bg-border mx-1" />
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground border border-border rounded-lg hover:bg-muted transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-success" />
                <span className="text-success">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy to Overleaf
              </>
            )}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground border border-border rounded-lg hover:bg-muted transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Download .tex
          </button>
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-destructive hover:text-destructive border border-border rounded-lg hover:bg-red-50 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden">
        <div className="absolute inset-0 flex">
          <div className="w-12 bg-muted/40 border-r border-border flex-shrink-0 overflow-hidden">
            <div className="pt-3 px-1">
              {Array.from({ length: lineCount }, (_, i) => (
                <div
                  key={i}
                  className="text-[11px] text-muted-foreground/60 text-right pr-2 leading-[1.6] font-mono"
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </div>
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="latex-editor flex-1 p-3 bg-transparent scrollbar-thin overflow-auto"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}
