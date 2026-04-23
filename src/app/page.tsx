"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import {
  Languages,
  ArrowRightLeft,
  Copy,
  Volume2,
  VolumeX,
  Trash2,
  RotateCcw,
  Loader2,
  Check,
  ChevronDown,
  Search,
  History,
  X,
  Globe,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { languages, targetLanguages, getLanguageByCode, type Language } from "@/lib/languages";
import { useToast } from "@/hooks/use-toast";

const MAX_CHARS = 5000;

interface TranslationHistoryItem {
  id: string;
  sourceText: string;
  translatedText: string;
  sourceLang: string;
  targetLang: string;
  timestamp: Date;
}

export default function Home() {
  const { toast } = useToast();

  // Translation state
  const [sourceText, setSourceText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [sourceLang, setSourceLang] = useState("auto");
  const [targetLang, setTargetLang] = useState("es");
  const [isLoading, setIsLoading] = useState(false);
  const [detectedLang, setDetectedLang] = useState<string | null>(null);

  // UI state
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [history, setHistory] = useState<TranslationHistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  // Search state for dropdowns
  const [sourceSearch, setSourceSearch] = useState("");
  const [targetSearch, setTargetSearch] = useState("");
  const [sourceOpen, setSourceOpen] = useState(false);
  const [targetOpen, setTargetOpen] = useState(false);

  const sourceTextareaRef = useRef<HTMLTextAreaElement>(null);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Character count
  const charCount = sourceText.length;
  const wordCount = sourceText.trim() ? sourceText.trim().split(/\s+/).length : 0;
  const translatedWordCount = translatedText.trim()
    ? translatedText.trim().split(/\s+/).length
    : 0;

  // Translate function
  const handleTranslate = useCallback(async () => {
    if (!sourceText.trim()) {
      toast({
        title: "Empty input",
        description: "Please enter some text to translate.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setDetectedLang(null);

    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: sourceText,
          sourceLang,
          targetLang,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Translation failed");
      }

      setTranslatedText(data.translatedText);
      setDetectedLang(data.detectedLanguage);

      // Add to history
      const historyItem: TranslationHistoryItem = {
        id: Date.now().toString(),
        sourceText: sourceText.slice(0, 100),
        translatedText: data.translatedText.slice(0, 100),
        sourceLang,
        targetLang,
        timestamp: new Date(),
      };
      setHistory((prev) => [historyItem, ...prev].slice(0, 20));

      toast({
        title: "Translation complete",
        description: `Translated using ${data.source === "azure" ? "Microsoft Translator" : "AI Engine"}`,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Translation failed";
      toast({
        title: "Translation error",
        description: message,
        variant: "destructive",
      });
      setTranslatedText("");
    } finally {
      setIsLoading(false);
    }
  }, [sourceText, sourceLang, targetLang, toast]);

  // Swap languages
  const handleSwap = useCallback(() => {
    if (sourceLang === "auto") {
      toast({
        title: "Cannot swap",
        description: "Cannot swap when source is set to auto-detect.",
        variant: "destructive",
      });
      return;
    }
    const tempLang = sourceLang;
    const tempText = sourceText;
    setSourceLang(targetLang);
    setTargetLang(tempLang);
    setSourceText(translatedText);
    setTranslatedText(tempText);
    setDetectedLang(null);
  }, [sourceLang, targetLang, sourceText, translatedText, toast]);

  // Copy translated text
  const handleCopy = useCallback(async () => {
    if (!translatedText) return;
    try {
      await navigator.clipboard.writeText(translatedText);
      setCopied(true);
      toast({ title: "Copied!", description: "Translation copied to clipboard." });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: "Copy failed",
        description: "Could not copy to clipboard.",
        variant: "destructive",
      });
    }
  }, [translatedText, toast]);

  // Text-to-speech
  const handleSpeak = useCallback(() => {
    if (!translatedText) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(translatedText);
    const langCode = targetLang === "zh-Hans" ? "zh-CN" : targetLang === "zh-Hant" ? "zh-TW" : targetLang;
    utterance.lang = langCode;
    utterance.rate = 0.9;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    speechRef.current = utterance;
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }, [translatedText, targetLang, isSpeaking]);

  // Clear all
  const handleClear = useCallback(() => {
    setSourceText("");
    setTranslatedText("");
    setDetectedLang(null);
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  // Reset
  const handleReset = useCallback(() => {
    handleClear();
    setSourceLang("auto");
    setTargetLang("es");
    setHistory([]);
  }, [handleClear]);

  // Handle keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        handleTranslate();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleTranslate]);

  // Filtered languages for search
  const filteredSourceLanguages = languages.filter(
    (l) =>
      l.name.toLowerCase().includes(sourceSearch.toLowerCase()) ||
      l.nativeName.toLowerCase().includes(sourceSearch.toLowerCase()) ||
      l.code.toLowerCase().includes(sourceSearch.toLowerCase())
  );

  const filteredTargetLanguages = targetLanguages.filter(
    (l) =>
      l.name.toLowerCase().includes(targetSearch.toLowerCase()) ||
      l.nativeName.toLowerCase().includes(targetSearch.toLowerCase()) ||
      l.code.toLowerCase().includes(targetSearch.toLowerCase())
  );

  const selectedSourceLang = getLanguageByCode(sourceLang);
  const selectedTargetLang = getLanguageByCode(targetLang);

  // Load history from a translation item
  const loadFromHistory = useCallback((item: TranslationHistoryItem) => {
    setSourceText(item.sourceText);
    setTranslatedText(item.translatedText);
    setSourceLang(item.sourceLang);
    setTargetLang(item.targetLang);
    setShowHistory(false);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-amber-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/25">
                <Languages className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  LingoFlow
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  AI-Powered Language Translation Tool
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="hidden sm:flex gap-1">
                <Sparkles className="h-3 w-3" />
                CodeAlpha Project
              </Badge>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowHistory(!showHistory)}
                aria-label="Translation history"
                className="relative"
              >
                <History className="h-4 w-4" />
                {history.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-amber-500 text-[9px] font-bold text-white flex items-center justify-center">
                    {history.length > 9 ? "9+" : history.length}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* History Panel */}
        {showHistory && (
          <Card className="mb-6 border-amber-200 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <History className="h-4 w-4 text-amber-600" />
                  Recent Translations
                </h3>
                <div className="flex items-center gap-2">
                  {history.length > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setHistory([])}
                      className="text-xs text-destructive hover:text-destructive"
                    >
                      Clear All
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => setShowHistory(false)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </div>
              {history.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No translation history yet. Start translating!
                </p>
              ) : (
                <ScrollArea className="max-h-48">
                  <div className="space-y-2">
                    {history.map((item) => {
                      const srcLang = getLanguageByCode(item.sourceLang);
                      const tgtLang = getLanguageByCode(item.targetLang);
                      return (
                        <button
                          key={item.id}
                          onClick={() => loadFromHistory(item)}
                          className="w-full text-left p-2.5 rounded-lg border bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                        >
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                            <span>{srcLang?.name || item.sourceLang}</span>
                            <ArrowRightLeft className="h-3 w-3" />
                            <span>{tgtLang?.name || item.targetLang}</span>
                            <span className="ml-auto text-[10px]">
                              {item.timestamp.toLocaleTimeString()}
                            </span>
                          </div>
                          <p className="text-sm font-medium truncate group-hover:text-amber-600 transition-colors">
                            {item.sourceText}
                          </p>
                          <p className="text-xs text-muted-foreground truncate mt-0.5">
                            → {item.translatedText}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </ScrollArea>
              )}
            </CardContent>
          </Card>
        )}

        {/* Language Selection Bar */}
        <div className="flex items-center gap-2 sm:gap-4 mb-4">
          {/* Source Language Selector */}
          <div className="flex-1">
            <Popover open={sourceOpen} onOpenChange={setSourceOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-between font-normal"
                  aria-label="Select source language"
                >
                  <span className="flex items-center gap-2 truncate">
                    {sourceLang === "auto" && (
                      <Globe className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                    )}
                    <span className="truncate">
                      {selectedSourceLang?.name || "Select Source"}
                    </span>
                    {sourceLang === "auto" && (
                      <Badge
                        variant="secondary"
                        className="text-[10px] px-1 py-0 h-4 shrink-0"
                      >
                        AUTO
                      </Badge>
                    )}
                  </span>
                  <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-72 p-0" align="start">
                <div className="p-2 border-b">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search languages..."
                      value={sourceSearch}
                      onChange={(e) => setSourceSearch(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 text-sm border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                    />
                  </div>
                </div>
                <ScrollArea className="h-64">
                  <div className="p-1">
                    {filteredSourceLanguages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setSourceLang(lang.code);
                          setSourceOpen(false);
                          setSourceSearch("");
                          setDetectedLang(null);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                          sourceLang === lang.code
                            ? "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 font-medium"
                            : "hover:bg-muted"
                        }`}
                      >
                        <span>{lang.name}</span>
                        <span className="text-muted-foreground ml-1.5 text-xs">
                          {lang.nativeName}
                        </span>
                      </button>
                    ))}
                    {filteredSourceLanguages.length === 0 && (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        No languages found
                      </p>
                    )}
                  </div>
                </ScrollArea>
              </PopoverContent>
            </Popover>
          </div>

          {/* Swap Button */}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleSwap}
                  disabled={sourceLang === "auto"}
                  aria-label="Swap languages"
                  className="shrink-0 h-10 w-10 rounded-full border-amber-300 dark:border-amber-800 hover:bg-amber-50 dark:hover:bg-amber-950/30 hover:border-amber-400 transition-all"
                >
                  <ArrowRightLeft className="h-4 w-4 text-amber-600" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {sourceLang === "auto"
                  ? "Select a specific source language to swap"
                  : "Swap source and target languages"}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {/* Target Language Selector */}
          <div className="flex-1">
            <Popover open={targetOpen} onOpenChange={setTargetOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-between font-normal"
                  aria-label="Select target language"
                >
                  <span className="truncate">
                    {selectedTargetLang?.name || "Select Target"}
                  </span>
                  <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-72 p-0" align="end">
                <div className="p-2 border-b">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search languages..."
                      value={targetSearch}
                      onChange={(e) => setTargetSearch(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 text-sm border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                    />
                  </div>
                </div>
                <ScrollArea className="h-64">
                  <div className="p-1">
                    {filteredTargetLanguages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setTargetLang(lang.code);
                          setTargetOpen(false);
                          setTargetSearch("");
                        }}
                        className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                          targetLang === lang.code
                            ? "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 font-medium"
                            : "hover:bg-muted"
                        }`}
                      >
                        <span>{lang.name}</span>
                        <span className="text-muted-foreground ml-1.5 text-xs">
                          {lang.nativeName}
                        </span>
                      </button>
                    ))}
                    {filteredTargetLanguages.length === 0 && (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        No languages found
                      </p>
                    )}
                  </div>
                </ScrollArea>
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Translation Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          {/* Source Panel */}
          <Card className="relative group">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="source-text"
                  className="text-sm font-medium text-muted-foreground flex items-center gap-1.5"
                >
                  {sourceLang === "auto" ? (
                    <>
                      <Globe className="h-3.5 w-3.5 text-amber-500" />
                      Source (Auto-detect)
                    </>
                  ) : (
                    `Source (${selectedSourceLang?.name || "Unknown"})`
                  )}
                </label>
                {sourceText && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSourceText("");
                      setTranslatedText("");
                      setDetectedLang(null);
                    }}
                    className="h-6 text-xs text-muted-foreground hover:text-destructive"
                    aria-label="Clear source text"
                  >
                    <X className="h-3 w-3 mr-1" />
                    Clear
                  </Button>
                )}
              </div>
              <Textarea
                ref={sourceTextareaRef}
                id="source-text"
                value={sourceText}
                onChange={(e) => {
                  if (e.target.value.length <= MAX_CHARS) {
                    setSourceText(e.target.value);
                  }
                }}
                placeholder="Enter text to translate..."
                className="min-h-[160px] sm:min-h-[200px] resize-none text-base border-0 focus-visible:ring-0 p-0 bg-transparent placeholder:text-muted-foreground/50"
                aria-label="Source text input"
              />
              <div className="flex items-center justify-between mt-2 pt-2 border-t">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>
                    {charCount}/{MAX_CHARS} chars
                  </span>
                  <span>{wordCount} words</span>
                </div>
                {charCount > MAX_CHARS * 0.9 && (
                  <span className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    Near limit
                  </span>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Target Panel */}
          <Card className="relative border-amber-200/50 dark:border-amber-800/30 bg-gradient-to-br from-amber-50/30 to-orange-50/30 dark:from-amber-950/10 dark:to-orange-950/10">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                  {detectedLang && sourceLang === "auto" ? (
                    <>
                      <Globe className="h-3.5 w-3.5 text-amber-500" />
                      Output
                      <Badge
                        variant="outline"
                        className="text-[10px] px-1.5 py-0 h-4 border-amber-300 text-amber-600"
                      >
                        Detected: {getLanguageByCode(detectedLang)?.name || detectedLang}
                      </Badge>
                    </>
                  ) : (
                    `Output (${selectedTargetLang?.name || "Unknown"})`
                  )}
                </label>
                {translatedText && (
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleCopy}
                      className="h-7 w-7"
                      aria-label="Copy translation"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-green-500" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleSpeak}
                      className="h-7 w-7"
                      aria-label={isSpeaking ? "Stop speaking" : "Listen to translation"}
                    >
                      {isSpeaking ? (
                        <VolumeX className="h-3.5 w-3.5 text-amber-500" />
                      ) : (
                        <Volume2 className="h-3.5 w-3.5" />
                      )}
                    </Button>
                  </div>
                )}
              </div>

              {isLoading ? (
                <div className="min-h-[160px] sm:min-h-[200px] flex flex-col items-center justify-center gap-3">
                  <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
                  <p className="text-sm text-muted-foreground">Translating...</p>
                </div>
              ) : translatedText ? (
                <div className="min-h-[160px] sm:min-h-[200px]">
                  <p className="text-base leading-relaxed whitespace-pre-wrap">
                    {translatedText}
                  </p>
                </div>
              ) : (
                <div className="min-h-[160px] sm:min-h-[200px] flex flex-col items-center justify-center gap-2">
                  <Languages className="h-10 w-10 text-muted-foreground/20" />
                  <p className="text-sm text-muted-foreground/60">
                    Translation will appear here
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between mt-2 pt-2 border-t">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  {translatedText && (
                    <span>{translatedWordCount} words</span>
                  )}
                </div>
                {isSpeaking && (
                  <Badge
                    variant="secondary"
                    className="text-[10px] gap-1 animate-pulse"
                  >
                    <Volume2 className="h-3 w-3" />
                    Speaking...
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            onClick={handleTranslate}
            disabled={isLoading || !sourceText.trim()}
            className="px-8 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-lg shadow-amber-500/25 disabled:opacity-50 disabled:shadow-none transition-all"
            size="lg"
            aria-label="Translate text"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Translating...
              </>
            ) : (
              <>
                <Languages className="h-4 w-4 mr-2" />
                Translate
              </>
            )}
          </Button>

          <Button
            variant="outline"
            onClick={handleClear}
            disabled={!sourceText && !translatedText}
            className="gap-2"
            aria-label="Clear text"
          >
            <Trash2 className="h-4 w-4" />
            Clear
          </Button>

          <Button
            variant="outline"
            onClick={handleReset}
            className="gap-2"
            aria-label="Reset all"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>

        {/* Keyboard shortcut hint */}
        <p className="text-center text-xs text-muted-foreground mt-3">
          Press{" "}
          <kbd className="px-1.5 py-0.5 text-[10px] font-mono border rounded bg-muted">
            Ctrl
          </kbd>{" "}
          +{" "}
          <kbd className="px-1.5 py-0.5 text-[10px] font-mono border rounded bg-muted">
            Enter
          </kbd>{" "}
          to translate quickly
        </p>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 dark:bg-slate-900/80 backdrop-blur-md mt-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
            <p>
              © {new Date().getFullYear()} LingoFlow — CodeAlpha AI Internship
              Project
            </p>
            <p className="flex items-center gap-1.5">
              Powered by
              <span className="font-medium text-amber-600 dark:text-amber-400">
                Microsoft Translator
              </span>
              &
              <span className="font-medium text-amber-600 dark:text-amber-400">
                AI Engine
              </span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
