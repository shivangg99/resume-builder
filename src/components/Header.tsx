"use client";

import { FileText, Key, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  apiKey: string;
  onApiKeyChange: (key: string) => void;
}

export default function Header({ apiKey, onApiKeyChange }: HeaderProps) {
  const [showKey, setShowKey] = useState(false);
  const [editing, setEditing] = useState(!apiKey);

  return (
    <header className="bg-white border-b border-border px-6 py-3 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
          <FileText className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-foreground tracking-tight">
            Resume Tailor
          </h1>
          <p className="text-xs text-muted-foreground">
            AI-powered LaTeX resume builder for Overleaf
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Key className="w-4 h-4 text-muted-foreground" />
        {editing ? (
          <div className="flex items-center gap-2">
            <input
              type={showKey ? "text" : "password"}
              value={apiKey}
              onChange={(e) => onApiKeyChange(e.target.value)}
              placeholder="sk-... (OpenAI API Key)"
              className="w-72 px-3 py-1.5 text-sm border border-border rounded-lg bg-muted/50 focus:outline-none focus:ring-2 focus:ring-ring/30 font-mono"
            />
            <button
              onClick={() => setShowKey(!showKey)}
              className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showKey ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
            {apiKey && (
              <button
                onClick={() => setEditing(false)}
                className="px-3 py-1.5 text-xs bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                Save
              </button>
            )}
          </div>
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground border border-border rounded-lg hover:bg-muted/50 transition-colors"
          >
            <span className="font-mono text-xs">
              {apiKey.slice(0, 7)}...{apiKey.slice(-4)}
            </span>
            <span className="text-xs text-primary">Edit</span>
          </button>
        )}
      </div>
    </header>
  );
}
