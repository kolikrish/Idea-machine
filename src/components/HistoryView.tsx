import { Bookmark, Film, Music, Search, Share2, Trash2 } from 'lucide-react';
import type { IdeaThread } from '../types/idea';

interface HistoryViewProps {
  title: string;
  subtitle: string;
  threads: IdeaThread[];
  searchQuery: string;
  onChangeSearch: (value: string) => void;
  onOpenThread: (id: string) => void;
  onShareThread: (thread: IdeaThread) => void;
  onToggleStar: (id: string) => void;
  onDeleteThread: (id: string) => void;
  onCreateNew: () => void;
}

export function HistoryView({
  title,
  subtitle,
  threads,
  searchQuery,
  onChangeSearch,
  onOpenThread,
  onShareThread,
  onToggleStar,
  onDeleteThread,
  onCreateNew,
}: HistoryViewProps) {
  const filtered = threads.filter((t) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      t.topic.toLowerCase().includes(q) ||
      t.result.titles.some((item) => item.title.toLowerCase().includes(q)) ||
      t.result.hashtags.some((h) => h.toLowerCase().includes(q))
    );
  });

  return (
    <div className="w-full max-w-[1260px] mx-auto px-3.5 sm:px-8 pt-4 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="font-display text-[26px] text-[#111827] dark:text-[#F9FAFB]">{title}</h1>
          <p className="text-[13.5px] text-[#4B5563] dark:text-[#9CA3AF] mt-0.5">{subtitle}</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="Filter by topic or #tag..."
            className="w-full rounded-xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] pl-9 pr-3 py-2 text-[13px] text-[#111827] dark:text-[#F3F4F6] placeholder:text-[#9CA3AF] dark:placeholder:text-[#6B7280] focus:outline-none focus:border-[#A78BFA]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#E5E7EB] dark:border-[#252A36] bg-[#F9FAFB] dark:bg-[#13161F] p-10 text-center">
          <p className="text-[14px] font-medium text-[#374151] dark:text-[#E5E7EB]">
            {threads.length === 0 ? 'No release kits generated yet' : 'No matching ideas found'}
          </p>
          <p className="text-[12.5px] text-[#6B7280] dark:text-[#9CA3AF] mt-1 mb-4">
            Start with any song or film concept to build YouTube titles, descriptions, and hashtags.
          </p>
          <button
            type="button"
            onClick={onCreateNew}
            className="rounded-xl bg-[#0F1117] dark:bg-white hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] px-4 py-2 text-[13px] font-medium text-white dark:text-[#0F1117] cursor-pointer"
          >
            Create First Release Kit
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((thread) => {
            const isSong = thread.resolvedMediaType === 'song';
            const topTitle =
              thread.result.titles[thread.selectedTitleIndex]?.title ?? thread.result.titles[0]?.title;
            return (
              <div
                key={thread.id}
                onClick={() => onOpenThread(thread.id)}
                className="group rounded-2xl border border-[#ECEEF2] dark:border-[#252A36] bg-white dark:bg-[#141720] hover:border-[#DDD6FE] dark:hover:border-[#6D28D9]/70 hover:shadow-[0_6px_22px_rgba(124,58,237,0.06)] dark:hover:shadow-[0_6px_24px_rgba(0,0,0,0.4)] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 transition-all cursor-pointer"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F3E8FF] dark:bg-[#7C3AED]/20 text-[#6D28D9] dark:text-[#DDD6FE] px-2 py-0.5 text-[11px] font-semibold">
                      {isSong ? <Music className="w-3 h-3" /> : <Film className="w-3 h-3" />}
                      {isSong ? 'Song' : 'Film'}
                    </span>
                    <span className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">{thread.writingStyle}</span>
                    <span className="text-[11px] text-[#9CA3AF]">•</span>
                    <span className="text-[11px] text-[#9CA3AF]">
                      {new Date(thread.updatedAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <h3 className="text-[15.5px] font-semibold text-[#111827] dark:text-[#F9FAFB] truncate">
                    {topTitle}
                  </h3>
                  <p className="text-[13px] text-[#4B5563] dark:text-[#9CA3AF] truncate mt-0.5">{thread.topic}</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {thread.result.hashtags.slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="text-[12px] font-medium text-[#7C3AED] dark:text-[#DDD6FE] bg-[#FAF5FF] dark:bg-[#7C3AED]/20 px-2.5 py-0.5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className="flex items-center justify-end gap-1 shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => onShareThread(thread)}
                    title="Share kit via Email, WhatsApp, or more"
                    className="w-8 h-8 rounded-lg hover:bg-[#F5F3FF] dark:hover:bg-[#7C3AED]/20 hover:text-[#7C3AED] dark:hover:text-[#A78BFA] flex items-center justify-center text-[#6B7280] dark:text-[#9CA3AF] cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleStar(thread.id)}
                    title={thread.starred ? 'Unsave' : 'Save'}
                    className="w-8 h-8 rounded-lg hover:bg-[#F3F4F6] dark:hover:bg-[#1C202B] flex items-center justify-center text-[#6B7280] dark:text-[#9CA3AF] cursor-pointer"
                  >
                    <Bookmark
                      className={`w-4 h-4 ${
                        thread.starred
                          ? 'fill-[#7C3AED] text-[#7C3AED] dark:fill-[#A78BFA] dark:text-[#A78BFA]'
                          : ''
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteThread(thread.id)}
                    title="Delete idea"
                    className="w-8 h-8 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/15 hover:text-red-600 dark:hover:text-red-400 flex items-center justify-center text-[#9CA3AF] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
