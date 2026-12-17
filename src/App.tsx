import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { HelpModal } from './components/HelpModal';
import { SettingsModal } from './components/SettingsModal';
import { ShareModal } from './components/ShareModal';
import { SidebarRail } from './components/SidebarRail';
import { TopHeader } from './components/TopHeader';
import type { ExamplePromptPreset } from './data/presets';
import { HomePage } from './pages/HomePage';
import { KitDetailPage } from './pages/KitDetailPage';
import { MediaStudioPage } from './pages/MediaStudioPage';
import { RecentIdeasPage } from './pages/RecentIdeasPage';
import { SavedKitsPage } from './pages/SavedKitsPage';
import { generateYouTubeKit, inferMediaType } from './services/aiService';
import { loadSettings, loadThreads, saveSettings, saveThreads } from './services/storageService';
import type { AppSettings, IdeaThread, MediaType, WritingStyle } from './types/idea';
import { formatFullKitMarkdown } from './utils/kitFormatters';

export function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [threads, setThreads] = useState<IdeaThread[]>(() => loadThreads());

  // Composer state
  const [topic, setTopic] = useState('');
  const [attachedLabel, setAttachedLabel] = useState('');
  const [attachedContext, setAttachedContext] = useState('');
  const [mediaType, setMediaType] = useState<MediaType>('auto');
  const [writingStyle, setWritingStyle] = useState<WritingStyle>('Viral & Punchy');
  const [seoBoost, setSeoBoost] = useState(true);

  // UI state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [shareThread, setShareThread] = useState<IdeaThread | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [fullKitCopied, setFullKitCopied] = useState(false);

  useEffect(() => {
    saveThreads(threads);
  }, [threads]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        void navigate('/recent');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate]);

  const activeRouteThread = useMemo(() => {
    if (!location.pathname.startsWith('/kit/')) return null;
    const id = location.pathname.slice('/kit/'.length);
    return threads.find((t) => t.id === id) ?? null;
  }, [location.pathname, threads]);

  const savedCount = useMemo(() => threads.filter((t) => t.starred).length, [threads]);

  const runGeneration = async (overrides?: {
    topic?: string;
    mediaType?: MediaType;
    writingStyle?: WritingStyle;
  }) => {
    const effectiveTopic = (overrides?.topic ?? topic).trim();
    if (!effectiveTopic) return;

    const effectiveMedia = overrides?.mediaType ?? mediaType;
    const effectiveStyle = overrides?.writingStyle ?? writingStyle;

    setIsLoading(true);
    setErrorMsg(null);

    try {
      const { result, providerUsed, modelUsed } = await generateYouTubeKit({
        topic: effectiveTopic,
        attachedContext: attachedContext || undefined,
        mediaType: effectiveMedia,
        writingStyle: effectiveStyle,
        seoBoost,
        settings,
      });

      const now = Date.now();
      const newThread: IdeaThread = {
        id: `idea_${now}_${Math.random().toString(36).slice(2, 7)}`,
        topic: effectiveTopic,
        attachedContext: attachedContext || undefined,
        mediaType: effectiveMedia,
        resolvedMediaType: result.detectedMediaType || inferMediaType(effectiveTopic, effectiveMedia),
        writingStyle: effectiveStyle,
        seoBoost,
        modelId: modelUsed,
        providerUsed,
        result,
        selectedTitleIndex: 0,
        starred: false,
        createdAt: now,
        updatedAt: now,
      };

      setThreads((prev) => [newThread, ...prev]);
      void navigate(`/kit/${newThread.id}`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Generation failed. Check your .env API key and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefine = async (targetThread: IdeaThread, instruction: string) => {
    if (isLoading) return;
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const { result, providerUsed, modelUsed } = await generateYouTubeKit({
        topic: targetThread.topic,
        attachedContext: targetThread.attachedContext,
        mediaType: targetThread.mediaType,
        writingStyle: targetThread.writingStyle,
        seoBoost: targetThread.seoBoost,
        settings,
        refineInstruction: instruction,
        previousResult: targetThread.result,
      });

      setThreads((prev) =>
        prev.map((t) =>
          t.id === targetThread.id
            ? {
                ...t,
                result,
                modelId: modelUsed,
                providerUsed,
                selectedTitleIndex: 0,
                updatedAt: Date.now(),
              }
            : t,
        ),
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to refine release kit.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectExample = (example: ExamplePromptPreset) => {
    setTopic(example.prompt);
    setMediaType(example.mediaType);
    setWritingStyle(example.style);
    void runGeneration({
      topic: example.prompt,
      mediaType: example.mediaType,
      writingStyle: example.style,
    });
  };

  const handleNewIdea = () => {
    setErrorMsg(null);
    setTopic('');
    setAttachedLabel('');
    setAttachedContext('');
    void navigate('/');
  };

  const handleCopyFullKit = async (targetThread: IdeaThread) => {
    try {
      await navigator.clipboard.writeText(formatFullKitMarkdown(targetThread));
      setFullKitCopied(true);
      setTimeout(() => setFullKitCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleToggleStar = (id: string) => {
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, starred: !t.starred } : t)));
  };

  const handleDeleteThread = (id: string) => {
    setThreads((prev) => prev.filter((t) => t.id !== id));
    if (activeRouteThread?.id === id) {
      void navigate('/recent');
    }
  };

  return (
    <div className="h-dvh w-full overflow-hidden bg-white dark:bg-[#09090B] text-[#111827] dark:text-[#F9FAFB] flex">
      <SidebarRail
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenHelp={() => setHelpOpen(true)}
        onShareActive={() => {
          if (activeRouteThread) setShareThread(activeRouteThread);
        }}
        hasActiveResult={Boolean(activeRouteThread)}
        userName={settings.userName}
        savedCount={savedCount}
        historyCount={threads.length}
      />

      <div className="flex-1 min-w-0 flex flex-col h-dvh bg-white dark:bg-[#09090B]">
        <TopHeader
          settings={settings}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onSelectModel={(modelId) => setSettings((prev) => ({ ...prev, selectedModel: modelId }))}
          onOpenSearch={() => void navigate('/recent')}
          onOpenShare={activeRouteThread ? () => setShareThread(activeRouteThread) : undefined}
          onNewThread={handleNewIdea}
        />

        <main className="flex-1 overflow-y-auto flex flex-col">
          {errorMsg && (
            <div className="max-w-[960px] w-full mx-auto px-5 sm:px-8 mt-2">
              <div className="rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/50 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-red-800 dark:text-red-200">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setErrorMsg(null)}
                  aria-label="Dismiss error"
                  className="rounded-lg p-1 text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/50 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  userName={settings.userName}
                  topic={topic}
                  onChangeTopic={setTopic}
                  attachedContext={attachedContext}
                  attachedLabel={attachedLabel}
                  onAttachContext={(label, text) => {
                    setAttachedLabel(label);
                    setAttachedContext(text);
                  }}
                  onClearContext={() => {
                    setAttachedLabel('');
                    setAttachedContext('');
                  }}
                  mediaType={mediaType}
                  onChangeMediaType={setMediaType}
                  writingStyle={writingStyle}
                  onChangeWritingStyle={setWritingStyle}
                  seoBoost={seoBoost}
                  onToggleSeoBoost={() => setSeoBoost((prev) => !prev)}
                  isLoading={isLoading}
                  onSubmit={() => void runGeneration()}
                  onSelectExample={handleSelectExample}
                />
              }
            />
            <Route
              path="/kit/:id"
              element={
                <KitDetailPage
                  threads={threads}
                  userName={settings.userName}
                  isLoading={isLoading}
                  onSelectTitle={(threadId, idx) =>
                    setThreads((prev) =>
                      prev.map((t) => (t.id === threadId ? { ...t, selectedTitleIndex: idx } : t)),
                    )
                  }
                  onUpdateDescription={(threadId, desc) =>
                    setThreads((prev) =>
                      prev.map((t) =>
                        t.id === threadId ? { ...t, result: { ...t.result, description: desc } } : t,
                      ),
                    )
                  }
                  onToggleStar={handleToggleStar}
                  onRegenerate={(target) =>
                    void handleRefine(target, 'Generate a fresh, distinct angle for all 5 titles and description.')
                  }
                  onRefine={(target, instruction) => void handleRefine(target, instruction)}
                  onOpenShare={(target) => setShareThread(target)}
                  onCopyFullKit={(target) => void handleCopyFullKit(target)}
                  fullKitCopied={fullKitCopied}
                />
              }
            />
            <Route
              path="/recent"
              element={
                <RecentIdeasPage
                  threads={threads}
                  searchQuery={searchQuery}
                  onChangeSearch={setSearchQuery}
                  onShareThread={(target) => setShareThread(target)}
                  onToggleStar={handleToggleStar}
                  onDeleteThread={handleDeleteThread}
                  onCreateNew={handleNewIdea}
                />
              }
            />
            <Route
              path="/saved"
              element={
                <SavedKitsPage
                  threads={threads}
                  searchQuery={searchQuery}
                  onChangeSearch={setSearchQuery}
                  onShareThread={(target) => setShareThread(target)}
                  onToggleStar={handleToggleStar}
                  onDeleteThread={handleDeleteThread}
                  onCreateNew={handleNewIdea}
                />
              }
            />
            <Route
              path="/songs"
              element={
                <MediaStudioPage
                  mediaFilter="song"
                  threads={threads}
                  searchQuery={searchQuery}
                  onChangeSearch={setSearchQuery}
                  onSelectComposerMode={setMediaType}
                  onShareThread={(target) => setShareThread(target)}
                  onToggleStar={handleToggleStar}
                  onDeleteThread={handleDeleteThread}
                  onCreateNew={handleNewIdea}
                />
              }
            />
            <Route
              path="/films"
              element={
                <MediaStudioPage
                  mediaFilter="film"
                  threads={threads}
                  searchQuery={searchQuery}
                  onChangeSearch={setSearchQuery}
                  onSelectComposerMode={setMediaType}
                  onShareThread={(target) => setShareThread(target)}
                  onToggleStar={handleToggleStar}
                  onDeleteThread={handleDeleteThread}
                  onCreateNew={handleNewIdea}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      {settingsOpen && (
        <SettingsModal
          open={settingsOpen}
          settings={settings}
          onClose={() => setSettingsOpen(false)}
          onSave={(next) => setSettings(next)}
        />
      )}
      <ShareModal
        open={Boolean(shareThread)}
        thread={shareThread}
        onClose={() => setShareThread(null)}
      />
      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
    </div>
  );
}

export default App;
