"use client";

import { History, ArrowRight } from "lucide-react";

interface Version {
  label: string;
  timestamp: Date;
  latex: string;
}

interface VersionHistoryProps {
  versions: Version[];
  onRestore: (latex: string) => void;
}

export default function VersionHistory({
  versions,
  onRestore,
}: VersionHistoryProps) {
  if (versions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-muted-foreground p-4">
        <History className="w-8 h-8 mb-2 opacity-40" />
        <p className="text-sm">No versions yet</p>
        <p className="text-xs mt-1">
          Versions are saved when you tailor or tweak your resume
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-2">
        {versions.map((version, i) => (
          <div
            key={i}
            className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/30 hover:bg-accent/30 transition-colors group"
          >
            <div>
              <p className="text-sm font-medium text-foreground">
                {version.label}
              </p>
              <p className="text-xs text-muted-foreground">
                {version.timestamp.toLocaleTimeString()} -{" "}
                {version.timestamp.toLocaleDateString()}
              </p>
            </div>
            <button
              onClick={() => onRestore(version.latex)}
              className="flex items-center gap-1 px-2.5 py-1 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity bg-accent rounded-md"
            >
              Restore <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
