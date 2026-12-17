import { useState } from 'react';
import {
  ArrowUp,
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Film,
  Hash,
  Loader2,
  MessageCircle,
  Music,
  Play,
  RefreshCw,
  Share2,
  Sparkles,
  Tag,
} from 'lucide-react';
import type { IdeaThread } from '../types/idea';
import { PurpleOrb } from './PurpleOrb';

interface ReleaseKitViewProps {
  thread: IdeaThread;
  userName: string;
  isLoading: boolean;
  onSelectTitle: (index: number) => void;
  onUpdateDescription: (description: string) => void;
  onToggleStar: () => void;
  onRegenerate: () => void;
  onRefine: (instruction: string) => void;
  onOpenShare: () => void;
  onCopyFullKit: () => void;
  fullKitCopied: boolean;
}

const REFINE_CHIPS = [
  'Shorter punchier titles (<55 chars)',
  'More cinematic & emotional',
  'Higher curiosity & viral hook',
  'Add stronger niche hashtags',
];

export function ReleaseKitView({
  thread,
  userName,
  isLoading,
  onSelectTitle,
  onUpdateDescription,
  onToggleStar,
  onRegenerate,
  onRefine,
  onOpenShare,
  onCopyFullKit,
  fullKitCopied,
}: ReleaseKitViewProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [refineInput, setRefineInput] = useState('');
  const [promptExpanded, setPromptExpanded] = useState(false);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // Fallback ignored if clipboard denied
    }
  };

  const { result } = thread;
  const activeTitle = result.titles[thread.selectedTitleIndex] ?? result.titles[0];
  const isSong = result.detectedMediaType === 'song';
  const topThreeHashtags = result.hashtags.slice(0, 3);
  const firstTwoDescLines = result.description
    .split('\n')
    .filter((line) => line.trim().length > 0)
    .slice(0, 2)
    .join(' ');
  const isLongPrompt = thread.topic.length > 220;

  const handleRefineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!refineInput.trim() || isLoading) return;
    onRefine(refineInput.trim());
    setRefineInput('');
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto px-3.5 sm:px-8 pt-2 pb-12">
      {/* Compact, well-aligned prompt summary header */}
      <div className="rounded-2xl border border-[#E5E7EB] dark:border-[#252A36] bg-[#F9FAFB]/80 dark:bg-[#13161F] p-3.5 sm:p-5 mb-4 sm:mb-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2.5">
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <div className="shrink-0">
              <PurpleOrb size="sm" isSpinning={isLoading} />
            </div>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3E8FF] dark:bg-[#7C3AED]/20 text-[#6D28D9] dark:text-[#DDD6FE] px-3 py-1 text-[12px] font-semibold">
                {isSong ? <Music className="w-3.5 h-3.5" /> : <Film className="w-3.5 h-3.5" />}
                {isSong ? 'Song Release' : 'Film / Video'}
              </span>
              <span className="rounded-full border border-[#E5E7EB] dark:border-[#2A3040] bg-white dark:bg-[#1A1E29] px-3 py-1 text-[12px] font-medium text-[#374151] dark:text-[#E5E7EB]">
                {thread.writingStyle}
              </span>
              <span className="rounded-full border border-[#E5E7EB] dark:border-[#2A3040] bg-white dark:bg-[#1A1E29] px-3 py-1 text-[12px] font-medium text-[#4B5563] dark:text-[#9CA3AF]">
                {thread.modelId}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto shrink-0">
            <button
              type="button"
              onClick={onToggleStar}
              title={thread.starred ? 'Remove from Saved Kits' : 'Save Kit'}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-[12.5px] sm:text-[13px] font-medium transition-colors cursor-pointer ${
                thread.starred
                  ? 'border-[#C4B5FD] dark:border-[#7C3AED] bg-[#F5F3FF] dark:bg-[#7C3AED]/20 text-[#6D28D9] dark:text-[#DDD6FE]'
                  : 'border-[#E5E7EB] dark:border-[#2A3040] bg-white dark:bg-[#1A1E29] text-[#374151] dark:text-[#E5E7EB] hover:bg-[#F3F4F6] dark:hover:bg-[#232836]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${thread.starred ? 'fill-[#7C3AED] text-[#7C3AED] dark:fill-[#A78BFA] dark:text-[#A78BFA]' : ''}`} />
              <span>{thread.starred ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={onRegenerate}
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] dark:border-[#2A3040] bg-white dark:bg-[#1A1E29] hover:bg-[#F3F4F6] dark:hover:bg-[#232836] px-3 py-2 text-[12.5px] sm:text-[13px] font-medium text-[#374151] dark:text-[#E5E7EB] disabled:opacity-50 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Regenerate</span>
            </button>

            <button
              type="button"
              onClick={onOpenShare}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DDD6FE] dark:border-[#5B21B6] bg-[#FAF5FF] dark:bg-[#2E1065]/50 hover:bg-[#F3E8FF] dark:hover:bg-[#4C1D95]/60 px-3 py-2 text-[12.5px] sm:text-[13px] font-medium text-[#6D28D9] dark:text-[#DDD6FE] transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>

            <button
              type="button"
              onClick={onCopyFullKit}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F1117] dark:bg-white hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] px-3.5 py-2 text-[12.5px] sm:text-[13px] font-medium text-white dark:text-[#0F1117] shadow-xs transition-colors cursor-pointer"
            >
              {fullKitCopied ? <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{fullKitCopied ? 'Copied Kit' : 'Copy Kit'}</span>
            </button>
          </div>
        </div>

        <div className="pl-0 sm:pl-12">
          <p
            className={`text-[14.5px] sm:text-[15px] font-medium text-[#111827] dark:text-[#F3F4F6] leading-[1.6] ${
              isLongPrompt && !promptExpanded ? 'line-clamp-3' : ''
            }`}
          >
            {thread.topic}
          </p>
          {isLongPrompt && (
            <button
              type="button"
              onClick={() => setPromptExpanded((prev) => !prev)}
              className="mt-1.5 inline-flex items-center gap-1 text-[12.5px] font-medium text-[#7C3AED] dark:text-[#A78BFA] hover:text-[#5B21B6] dark:hover:text-[#C4B5FD] cursor-pointer"
            >
              <span>{promptExpanded ? 'Show less' : 'Show full prompt'}</span>
              {promptExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>

      {/* Main 2-column workspace: Titles + Description (Left) | Live Preview + Hashtags + Tags (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Section 1: YouTube Titles */}
          <section className="rounded-2xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] p-4 sm:p-6 shadow-[0_2px_14px_rgba(17,24,39,0.03)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.3)]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-[15.5px] font-semibold text-[#111827] dark:text-[#F9FAFB] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                  <span>YouTube Title Concepts</span>
                  <span className="text-[12px] font-medium text-[#4B5563] dark:text-[#D1D5DB] bg-[#F3F4F6] dark:bg-[#232836] px-2.5 py-0.5 rounded-full">
                    {result.titles.length} options
                  </span>
                </h2>
                <p className="text-[13px] text-[#4B5563] dark:text-[#9CA3AF] mt-1">
                  Click any title to preview how it appears on YouTube, or copy directly.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {result.titles.map((item, index) => {
                const isSelected = index === thread.selectedTitleIndex;
                const charLen = item.title.length;
                const isIdealLength = charLen <= 68;
                const copyId = `title-${index}`;
                const isCopied = copiedKey === copyId;

                return (
                  <div
                    key={`${item.title}-${index}`}
                    onClick={() => onSelectTitle(index)}
                    className={`group rounded-xl border p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#8B5CF6] bg-[#FAF5FF]/75 dark:bg-[#7C3AED]/15 shadow-[0_2px_14px_rgba(124,58,237,0.08)]'
                        : 'border-[#E5E7EB] dark:border-[#252A36] bg-[#F9FAFB]/70 dark:bg-[#0D0F14]/70 hover:bg-white dark:hover:bg-[#1A1E29] hover:border-[#D1D5DB] dark:hover:border-[#374151]'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span
                          className={`inline-flex items-center justify-center w-5 h-5 rounded-full border text-[11px] font-semibold ${
                            isSelected
                              ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                              : 'border-[#D1D5DB] dark:border-[#374151] bg-white dark:bg-[#1A1E29] text-[#4B5563] dark:text-[#D1D5DB]'
                          }`}
                        >
                          {index + 1}
                        </span>
                        <span className="text-[12px] font-semibold text-[#6D28D9] dark:text-[#DDD6FE] bg-[#F3E8FF] dark:bg-[#7C3AED]/25 px-2.5 py-0.5 rounded-md">
                          {item.angle}
                        </span>
                        <span
                          className={`text-[12px] font-medium px-2.5 py-0.5 rounded-md ${
                            isIdealLength
                              ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                              : 'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300'
                          }`}
                        >
                          {charLen} chars {isIdealLength ? '· Fits mobile' : '· May truncate'}
                        </span>
                      </div>
                      <p className="text-[15.5px] font-semibold text-[#111827] dark:text-[#F9FAFB] leading-snug">
                        {item.title}
                      </p>
                      <p className="text-[13px] text-[#4B5563] dark:text-[#9CA3AF] mt-1 leading-relaxed">
                        {item.hookReason}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        copyText(copyId, item.title);
                      }}
                      className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] dark:border-[#2A3040] bg-white dark:bg-[#1A1E29] hover:bg-[#F3F4F6] dark:hover:bg-[#232836] px-3 py-1.5 text-[12.5px] font-medium text-[#374151] dark:text-[#E5E7EB] transition-colors cursor-pointer self-end sm:self-start"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span className="text-emerald-700 dark:text-emerald-300">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#4B5563] dark:text-[#9CA3AF]" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 2: YouTube Description Editor */}
          <section className="rounded-2xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] p-4 sm:p-6 shadow-[0_2px_14px_rgba(17,24,39,0.03)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.3)] flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
              <div>
                <h2 className="text-[15.5px] font-semibold text-[#111827] dark:text-[#F9FAFB]">
                  YouTube Description
                </h2>
                <p className="text-[13px] text-[#4B5563] dark:text-[#9CA3AF] mt-0.5">
                  Editable &amp; ready to paste — strongest hook sits above the “Show more” fold.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyText('desc', result.description)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] dark:border-[#2A3040] bg-white dark:bg-[#1A1E29] hover:bg-[#F9FAFB] dark:hover:bg-[#232836] px-3.5 py-2 text-[12.5px] font-medium text-[#374151] dark:text-[#E5E7EB] transition-colors cursor-pointer shrink-0"
              >
                {copiedKey === 'desc' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-700 dark:text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#4B5563] dark:text-[#9CA3AF]" />
                    <span>Copy Description</span>
                  </>
                )}
              </button>
            </div>

            <textarea
              id="youtube-description-editor"
              name="youtubeDescription"
              value={result.description}
              onChange={(e) => onUpdateDescription(e.target.value)}
              rows={12}
              className="w-full rounded-xl border border-[#E5E7EB] dark:border-[#252A36] bg-[#F9FAFB] dark:bg-[#0D0F14] p-4 text-[14px] leading-[1.65] text-[#111827] dark:text-[#F3F4F6] focus:outline-none focus:bg-white dark:focus:bg-[#0D0F14] focus:border-[#A78BFA] resize-y"
            />

            <div className="mt-2.5 flex items-center justify-between text-[12.5px] font-medium text-[#4B5563] dark:text-[#9CA3AF]">
              <span>{result.description.length} / 5,000 YouTube chars</span>
              <span>{result.description.trim().split(/\s+/).filter(Boolean).length} words</span>
            </div>

            {result.pinnedComment && (
              <div className="mt-4 rounded-xl border border-[#E9D5FF] dark:border-[#5B21B6]/60 bg-[#FAF5FF]/70 dark:bg-[#2E1065]/30 p-4">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[12.5px] font-semibold text-[#6D28D9] dark:text-[#DDD6FE] inline-flex items-center gap-1.5">
                    <MessageCircle className="w-4 h-4" />
                    Suggested Pinned Comment
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText('pinned', result.pinnedComment ?? '')}
                    className="text-[12.5px] font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:text-[#5B21B6] dark:hover:text-[#C4B5FD] cursor-pointer"
                  >
                    {copiedKey === 'pinned' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <p className="text-[13.5px] text-[#1F2937] dark:text-[#E5E7EB] leading-relaxed">
                  {result.pinnedComment}
                </p>
              </div>
            )}
          </section>

          {/* Non-overlapping Refine Card */}
          <section className="rounded-2xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] p-4 sm:p-5 shadow-[0_2px_14px_rgba(17,24,39,0.03)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.3)]">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-[12.5px] font-semibold text-[#374151] dark:text-[#E5E7EB] mr-1">
                Refine this kit:
              </span>
              {REFINE_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  disabled={isLoading}
                  onClick={() => onRefine(chip)}
                  className="rounded-full border border-[#E5E7EB] dark:border-[#2A3040] bg-[#F9FAFB] dark:bg-[#1A1E29] hover:bg-[#F5F3FF] dark:hover:bg-[#7C3AED]/20 hover:border-[#DDD6FE] dark:hover:border-[#7C3AED] hover:text-[#6D28D9] dark:hover:text-[#DDD6FE] px-3 py-1 text-[12px] font-medium text-[#374151] dark:text-[#D1D5DB] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
            <form onSubmit={handleRefineSubmit} className="flex items-center gap-2">
              <input
                id="refine-kit-input"
                name="refineInstruction"
                type="text"
                value={refineInput}
                onChange={(e) => setRefineInput(e.target.value)}
                placeholder="Ask AI to tweak titles, description tone, or hashtags..."
                className="min-w-0 flex-1 bg-[#F9FAFB] dark:bg-[#0D0F14] border border-[#E5E7EB] dark:border-[#252A36] rounded-xl px-3.5 py-2.5 text-[14px] text-[#111827] dark:text-[#F3F4F6] placeholder:text-[#6B7280] focus:outline-none focus:bg-white dark:focus:bg-[#0D0F14] focus:border-[#A78BFA]"
              />
              <button
                type="submit"
                disabled={!refineInput.trim() || isLoading}
                className="w-10 h-10 shrink-0 rounded-xl bg-[#0F1117] dark:bg-white hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] disabled:bg-[#E5E7EB] dark:disabled:bg-[#252A36] text-white dark:text-[#0F1117] disabled:text-[#9CA3AF] dark:disabled:text-[#6B7280] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Refine release kit"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowUp className="w-4 h-4" />}
              </button>
            </form>
          </section>
        </div>

        {/* Right Column: Live YouTube Preview + Hashtags + Tags */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Live YouTube Preview Card */}
          <section className="rounded-2xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] p-4 sm:p-5 shadow-[0_2px_14px_rgba(17,24,39,0.03)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.3)]">
            <div className="flex items-center justify-between mb-3.5">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-[#4B5563] dark:text-[#9CA3AF]">
                Live YouTube Preview
              </span>
              <span className="text-[12px] text-[#7C3AED] dark:text-[#A78BFA] font-semibold">
                Watch Card
              </span>
            </div>

            {/* Mock Thumbnail */}
            <div className="relative rounded-xl overflow-hidden aspect-video bg-gradient-to-br from-[#1E1B4B] via-[#4C1D95] to-[#0F172A] p-4 flex flex-col justify-between text-white mb-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider bg-white/15 backdrop-blur-xs px-2.5 py-0.5 rounded-md">
                  {isSong ? 'Official Audio / MV' : '4K Film'}
                </span>
                <span className="text-[11px] font-mono font-medium bg-black/55 px-2 py-0.5 rounded">
                  {isSong ? '03:24' : '08:15'}
                </span>
              </div>
              <div className="flex items-end justify-between gap-2">
                <p className="text-[16px] font-bold tracking-tight uppercase leading-tight drop-shadow-sm max-w-[75%]">
                  {result.thumbnailHook || (isSong ? 'PLAY WITH HEADPHONES' : 'WATCH TILL THE END')}
                </p>
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
                  <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                </div>
              </div>
            </div>

            {/* Mock Video Metadata */}
            <h3 className="text-[15.5px] font-semibold text-[#0F172A] dark:text-[#F9FAFB] leading-snug line-clamp-2">
              {activeTitle?.title}
            </h3>
            <div className="mt-2 flex items-center gap-2 text-[12.5px] text-[#4B5563] dark:text-[#9CA3AF]">
              <span className="w-6 h-6 rounded-full bg-[#7C3AED] text-white text-[10px] font-bold inline-flex items-center justify-center">
                {(userName[0] ?? 'C').toUpperCase()}
              </span>
              <span className="font-semibold text-[#1F2937] dark:text-[#E5E7EB]">{userName} Studio</span>
              <span>•</span>
              <span>Just now</span>
            </div>
            <div className="mt-3 rounded-xl bg-[#F3F4F6] dark:bg-[#1C202B] p-3 text-[12.5px] leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
              <div className="text-[#2563EB] dark:text-[#60A5FA] font-medium mb-1 flex flex-wrap gap-1.5">
                {topThreeHashtags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <p className="line-clamp-2 text-[#374151] dark:text-[#D1D5DB]">{firstTwoDescLines}</p>
            </div>
          </section>

          {/* Hashtags Card */}
          <section className="rounded-2xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] p-4 sm:p-5 shadow-[0_2px_14px_rgba(17,24,39,0.03)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.3)]">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="text-[15px] font-semibold text-[#111827] dark:text-[#F9FAFB] inline-flex items-center gap-1.5">
                <Hash className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                <span>Hashtags ({result.hashtags.length})</span>
              </h2>
              <button
                type="button"
                onClick={() => copyText('hashtags', result.hashtags.join(' '))}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] dark:border-[#2A3040] bg-white dark:bg-[#1A1E29] hover:bg-[#F9FAFB] dark:hover:bg-[#232836] px-3 py-1.5 text-[12.5px] font-medium text-[#374151] dark:text-[#E5E7EB] cursor-pointer"
              >
                {copiedKey === 'hashtags' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-700 dark:text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#4B5563] dark:text-[#9CA3AF]" />
                    <span>Copy All</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {result.hashtags.map((tag, idx) => (
                <button
                  key={`${tag}-${idx}`}
                  type="button"
                  onClick={() => copyText(`hash-${idx}`, tag)}
                  title="Click to copy hashtag"
                  className={`rounded-lg px-3 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer ${
                    copiedKey === `hash-${idx}`
                      ? 'bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/40'
                      : idx < 3
                        ? 'bg-[#F3E8FF] dark:bg-[#7C3AED]/25 text-[#6D28D9] dark:text-[#DDD6FE] border border-[#DDD6FE] dark:border-[#6D28D9]/50 hover:bg-[#EDE9FE] dark:hover:bg-[#7C3AED]/35'
                        : 'bg-[#F9FAFB] dark:bg-[#1A1E29] text-[#1F2937] dark:text-[#E5E7EB] border border-[#E5E7EB] dark:border-[#2A3040] hover:bg-[#F3F4F6] dark:hover:bg-[#232836]'
                  }`}
                >
                  {copiedKey === `hash-${idx}` ? 'Copied!' : tag}
                </button>
              ))}
            </div>
            <p className="mt-3 text-[12px] text-[#4B5563] dark:text-[#9CA3AF]">
              Purple badges show your top 3 hashtags featured above the YouTube title.
            </p>
          </section>

          {/* Studio Tags */}
          <section className="rounded-2xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] p-4 sm:p-5 shadow-[0_2px_14px_rgba(17,24,39,0.03)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.3)]">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[15px] font-semibold text-[#111827] dark:text-[#F9FAFB] inline-flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-[#4B5563] dark:text-[#9CA3AF]" />
                <span>YouTube Studio Tags</span>
              </h2>
              <button
                type="button"
                onClick={() => copyText('tags', result.tags.join(', '))}
                className="text-[12.5px] font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:text-[#5B21B6] dark:hover:text-[#C4B5FD] cursor-pointer"
              >
                {copiedKey === 'tags' ? 'Copied CSV!' : 'Copy CSV'}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {result.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-[#F3F4F6] dark:bg-[#1A1E29] px-2.5 py-1 text-[12px] font-medium text-[#374151] dark:text-[#D1D5DB]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
