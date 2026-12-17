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
      <div className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB]/80 p-3.5 sm:p-5 mb-4 sm:mb-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2.5">
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <div className="shrink-0">
              <PurpleOrb size="sm" isSpinning={isLoading} />
            </div>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3E8FF] text-[#6D28D9] px-3 py-1 text-[12px] font-semibold">
                {isSong ? <Music className="w-3.5 h-3.5" /> : <Film className="w-3.5 h-3.5" />}
                {isSong ? 'Song Release' : 'Film / Video'}
              </span>
              <span className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-[12px] font-medium text-[#374151]">
                {thread.writingStyle}
              </span>
              <span className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-[12px] font-medium text-[#4B5563]">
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
                  ? 'border-[#C4B5FD] bg-[#F5F3FF] text-[#6D28D9]'
                  : 'border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F3F4F6]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${thread.starred ? 'fill-[#7C3AED] text-[#7C3AED]' : ''}`} />
              <span>{thread.starred ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={onRegenerate}
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#F3F4F6] px-3 py-2 text-[12.5px] sm:text-[13px] font-medium text-[#374151] disabled:opacity-50 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Regenerate</span>
            </button>

            <button
              type="button"
              onClick={onOpenShare}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DDD6FE] bg-[#FAF5FF] hover:bg-[#F3E8FF] px-3 py-2 text-[12.5px] sm:text-[13px] font-medium text-[#6D28D9] transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>

            <button
              type="button"
              onClick={onCopyFullKit}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F1117] hover:bg-[#1F2937] px-3.5 py-2 text-[12.5px] sm:text-[13px] font-medium text-white shadow-xs transition-colors cursor-pointer"
            >
              {fullKitCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{fullKitCopied ? 'Copied Kit' : 'Copy Kit'}</span>
            </button>
          </div>
        </div>

        <div className="pl-0 sm:pl-12">
          <p
            className={`text-[14.5px] sm:text-[15px] font-medium text-[#111827] leading-[1.6] ${
              isLongPrompt && !promptExpanded ? 'line-clamp-3' : ''
            }`}
          >
            {thread.topic}
          </p>
          {isLongPrompt && (
            <button
              type="button"
              onClick={() => setPromptExpanded((prev) => !prev)}
              className="mt-1.5 inline-flex items-center gap-1 text-[12.5px] font-medium text-[#7C3AED] hover:text-[#5B21B6] cursor-pointer"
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
          <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 shadow-[0_2px_14px_rgba(17,24,39,0.03)]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-[15.5px] font-semibold text-[#111827] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#7C3AED]" />
                  <span>YouTube Title Concepts</span>
                  <span className="text-[12px] font-medium text-[#4B5563] bg-[#F3F4F6] px-2.5 py-0.5 rounded-full">
                    {result.titles.length} options
                  </span>
                </h2>
                <p className="text-[13px] text-[#4B5563] mt-1">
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
                        ? 'border-[#8B5CF6] bg-[#FAF5FF]/75 shadow-[0_2px_14px_rgba(124,58,237,0.08)]'
                        : 'border-[#E5E7EB] bg-[#F9FAFB]/70 hover:bg-white hover:border-[#D1D5DB]'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span
                          className={`inline-flex items-center justify-center w-5 h-5 rounded-full border text-[11px] font-semibold ${
                            isSelected
                              ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                              : 'border-[#D1D5DB] bg-white text-[#4B5563]'
                          }`}
                        >
                          {index + 1}
                        </span>
                        <span className="text-[12px] font-semibold text-[#6D28D9] bg-[#F3E8FF] px-2.5 py-0.5 rounded-md">
                          {item.angle}
                        </span>
                        <span
                          className={`text-[12px] font-medium px-2.5 py-0.5 rounded-md ${
                            isIdealLength
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {charLen} chars {isIdealLength ? '· Fits mobile' : '· May truncate'}
                        </span>
                      </div>
                      <p className="text-[15.5px] font-semibold text-[#111827] leading-snug">
                        {item.title}
                      </p>
                      <p className="text-[13px] text-[#4B5563] mt-1 leading-relaxed">{item.hookReason}</p>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        copyText(copyId, item.title);
                      }}
                      className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F3F4F6] px-3 py-1.5 text-[12.5px] font-medium text-[#374151] transition-colors cursor-pointer self-end sm:self-start"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#4B5563]" />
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
          <section className="rounded-2xl border border-[#E5E7EB] bg-white p-4 sm:p-6 shadow-[0_2px_14px_rgba(17,24,39,0.03)] flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
              <div>
                <h2 className="text-[15.5px] font-semibold text-[#111827]">YouTube Description</h2>
                <p className="text-[13px] text-[#4B5563] mt-0.5">
                  Editable &amp; ready to paste — strongest hook sits above the “Show more” fold.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyText('desc', result.description)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] px-3.5 py-2 text-[12.5px] font-medium text-[#374151] transition-colors cursor-pointer shrink-0"
              >
                {copiedKey === 'desc' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#4B5563]" />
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
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 text-[14px] leading-[1.65] text-[#111827] focus:outline-none focus:bg-white focus:border-[#A78BFA] resize-y"
            />

            <div className="mt-2.5 flex items-center justify-between text-[12.5px] font-medium text-[#4B5563]">
              <span>{result.description.length} / 5,000 YouTube chars</span>
              <span>{result.description.trim().split(/\s+/).filter(Boolean).length} words</span>
            </div>

            {result.pinnedComment && (
              <div className="mt-4 rounded-xl border border-[#E9D5FF] bg-[#FAF5FF]/70 p-4">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[12.5px] font-semibold text-[#6D28D9] inline-flex items-center gap-1.5">
                    <MessageCircle className="w-4 h-4" />
                    Suggested Pinned Comment
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText('pinned', result.pinnedComment ?? '')}
                    className="text-[12.5px] font-semibold text-[#7C3AED] hover:text-[#5B21B6] cursor-pointer"
                  >
                    {copiedKey === 'pinned' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <p className="text-[13.5px] text-[#1F2937] leading-relaxed">{result.pinnedComment}</p>
              </div>
            )}
          </section>

          {/* Non-overlapping Refine Card */}
          <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_2px_14px_rgba(17,24,39,0.03)]">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-[12.5px] font-semibold text-[#374151] mr-1">Refine this kit:</span>
              {REFINE_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  disabled={isLoading}
                  onClick={() => onRefine(chip)}
                  className="rounded-full border border-[#E5E7EB] bg-[#F9FAFB] hover:bg-[#F5F3FF] hover:border-[#DDD6FE] hover:text-[#6D28D9] px-3 py-1 text-[12px] font-medium text-[#374151] transition-colors disabled:opacity-50 cursor-pointer"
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
                className="min-w-0 flex-1 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl px-3.5 py-2.5 text-[14px] text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:bg-white focus:border-[#A78BFA]"
              />
              <button
                type="submit"
                disabled={!refineInput.trim() || isLoading}
                className="w-10 h-10 shrink-0 rounded-xl bg-[#0F1117] hover:bg-[#1F2937] disabled:bg-[#E5E7EB] text-white disabled:text-[#9CA3AF] flex items-center justify-center transition-colors cursor-pointer"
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
          <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_2px_14px_rgba(17,24,39,0.03)]">
            <div className="flex items-center justify-between mb-3.5">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-[#4B5563]">
                Live YouTube Preview
              </span>
              <span className="text-[12px] text-[#7C3AED] font-semibold">Watch Card</span>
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
            <h3 className="text-[15.5px] font-semibold text-[#0F172A] leading-snug line-clamp-2">
              {activeTitle?.title}
            </h3>
            <div className="mt-2 flex items-center gap-2 text-[12.5px] text-[#4B5563]">
              <span className="w-6 h-6 rounded-full bg-[#7C3AED] text-white text-[10px] font-bold inline-flex items-center justify-center">
                {(userName[0] ?? 'C').toUpperCase()}
              </span>
              <span className="font-semibold text-[#1F2937]">{userName} Studio</span>
              <span>•</span>
              <span>Just now</span>
            </div>
            <div className="mt-3 rounded-xl bg-[#F3F4F6] p-3 text-[12.5px] leading-relaxed text-[#374151]">
              <div className="text-[#2563EB] font-medium mb-1 flex flex-wrap gap-1.5">
                {topThreeHashtags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <p className="line-clamp-2 text-[#374151]">{firstTwoDescLines}</p>
            </div>
          </section>

          {/* Hashtags Card */}
          <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_2px_14px_rgba(17,24,39,0.03)]">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="text-[15px] font-semibold text-[#111827] inline-flex items-center gap-1.5">
                <Hash className="w-4 h-4 text-[#7C3AED]" />
                <span>Hashtags ({result.hashtags.length})</span>
              </h2>
              <button
                type="button"
                onClick={() => copyText('hashtags', result.hashtags.join(' '))}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] px-3 py-1.5 text-[12.5px] font-medium text-[#374151] cursor-pointer"
              >
                {copiedKey === 'hashtags' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#4B5563]" />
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
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : idx < 3
                        ? 'bg-[#F3E8FF] text-[#6D28D9] border border-[#DDD6FE] hover:bg-[#EDE9FE]'
                        : 'bg-[#F9FAFB] text-[#1F2937] border border-[#E5E7EB] hover:bg-[#F3F4F6]'
                  }`}
                >
                  {copiedKey === `hash-${idx}` ? 'Copied!' : tag}
                </button>
              ))}
            </div>
            <p className="mt-3 text-[12px] text-[#4B5563]">
              Purple badges show your top 3 hashtags featured above the YouTube title.
            </p>
          </section>

          {/* Studio Tags */}
          <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_2px_14px_rgba(17,24,39,0.03)]">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[15px] font-semibold text-[#111827] inline-flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-[#4B5563]" />
                <span>YouTube Studio Tags</span>
              </h2>
              <button
                type="button"
                onClick={() => copyText('tags', result.tags.join(', '))}
                className="text-[12.5px] font-semibold text-[#7C3AED] hover:text-[#5B21B6] cursor-pointer"
              >
                {copiedKey === 'tags' ? 'Copied CSV!' : 'Copy CSV'}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {result.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-[#F3F4F6] px-2.5 py-1 text-[12px] font-medium text-[#374151]"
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
