"use client";

import { useState, useCallback, useEffect } from "react";
import { Briefcase, Wand2, History } from "lucide-react";
import Header from "@/components/Header";
import LatexEditor from "@/components/LatexEditor";
import JobDescriptionPanel from "@/components/JobDescriptionPanel";
import TweakPanel from "@/components/TweakPanel";
import VersionHistory from "@/components/VersionHistory";
import { BASE_LATEX_RESUME } from "@/lib/resume-template";

type Tab = "jd" | "tweak" | "history";

interface Version {
  label: string;
  timestamp: Date;
  latex: string;
}

const STORAGE_KEYS = {
  RESUME: "resume-tailor-latex",
  API_KEY: "resume-tailor-api-key",
} as const;

export default function Home() {
  const [latex, setLatex] = useState(BASE_LATEX_RESUME);
  const [apiKey, setApiKey] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("jd");
  const [versions, setVersions] = useState<Version[]>([]);

  const [history, setHistory] = useState<string[]>([BASE_LATEX_RESUME]);
  const [historyIndex, setHistoryIndex] = useState(0);

  useEffect(() => {
    const savedResume = localStorage.getItem(STORAGE_KEYS.RESUME);
    const savedKey = localStorage.getItem(STORAGE_KEYS.API_KEY);
    if (savedResume) {
      setLatex(savedResume);
      setHistory([savedResume]);
    }
    if (savedKey) setApiKey(savedKey);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RESUME, latex);
  }, [latex]);

  useEffect(() => {
    if (apiKey) {
      localStorage.setItem(STORAGE_KEYS.API_KEY, apiKey);
    }
  }, [apiKey]);

  const updateLatex = useCallback(
    (newLatex: string) => {
      setLatex(newLatex);
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(newLatex);
      if (newHistory.length > 50) newHistory.shift();
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    },
    [history, historyIndex]
  );

  const handleUndo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setLatex(history[newIndex]);
    }
  }, [history, historyIndex]);

  const handleRedo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setLatex(history[newIndex]);
    }
  }, [history, historyIndex]);

  const handleReset = useCallback(() => {
    if (confirm("Reset resume to the base template? This can be undone.")) {
      updateLatex(BASE_LATEX_RESUME);
      setVersions((prev) => [
        { label: "Reset to base template", timestamp: new Date(), latex: BASE_LATEX_RESUME },
        ...prev,
      ]);
    }
  }, [updateLatex]);

  const handleTailoredResume = useCallback(
    (tailored: string) => {
      setVersions((prev) => [
        { label: "Tailored for JD", timestamp: new Date(), latex },
        ...prev,
      ]);
      updateLatex(tailored);
    },
    [latex, updateLatex]
  );

  const handleTweakedResume = useCallback(
    (tweaked: string) => {
      setVersions((prev) => [
        { label: "Before tweak", timestamp: new Date(), latex },
        ...prev,
      ]);
      updateLatex(tweaked);
    },
    [latex, updateLatex]
  );

  const handleRestore = useCallback(
    (restoredLatex: string) => {
      setVersions((prev) => [
        { label: "Before restore", timestamp: new Date(), latex },
        ...prev,
      ]);
      updateLatex(restoredLatex);
    },
    [latex, updateLatex]
  );

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    {
      id: "jd",
      label: "Tailor for JD",
      icon: <Briefcase className="w-4 h-4" />,
    },
    {
      id: "tweak",
      label: "Quick Tweak",
      icon: <Wand2 className="w-4 h-4" />,
    },
    {
      id: "history",
      label: "Versions",
      icon: <History className="w-4 h-4" />,
    },
  ];

  return (
    <div className="flex flex-col h-screen">
      <Header apiKey={apiKey} onApiKeyChange={setApiKey} />

      <main className="flex-1 flex overflow-hidden">
        {/* Left: LaTeX Editor */}
        <div className="flex-1 p-4 pr-2 min-w-0">
          <LatexEditor
            value={latex}
            onChange={updateLatex}
            onReset={handleReset}
            history={history}
            historyIndex={historyIndex}
            onUndo={handleUndo}
            onRedo={handleRedo}
            canUndo={historyIndex > 0}
            canRedo={historyIndex < history.length - 1}
          />
        </div>

        {/* Right: Sidebar */}
        <div className="w-[420px] flex-shrink-0 flex flex-col p-4 pl-2">
          <div className="flex flex-col h-full bg-white rounded-xl border border-border overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-border">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium transition-colors relative ${
                    activeTab === tab.id
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full" />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-hidden">
              {activeTab === "jd" && (
                <JobDescriptionPanel
                  apiKey={apiKey}
                  resume={latex}
                  onTailoredResume={handleTailoredResume}
                />
              )}
              {activeTab === "tweak" && (
                <TweakPanel
                  apiKey={apiKey}
                  resume={latex}
                  onTweakedResume={handleTweakedResume}
                />
              )}
              {activeTab === "history" && (
                <VersionHistory
                  versions={versions}
                  onRestore={handleRestore}
                />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
