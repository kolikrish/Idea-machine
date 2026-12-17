import { useMemo } from 'react';
import { Film, Music } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { HistoryView } from '../components/HistoryView';
import type { IdeaThread, MediaType, ResolvedMediaType } from '../types/idea';

interface MediaStudioPageProps {
  mediaFilter: ResolvedMediaType;
  threads: IdeaThread[];
  searchQuery: string;
  onChangeSearch: (value: string) => void;
  onSelectComposerMode: (mode: MediaType) => void;
  onShareThread: (thread: IdeaThread) => void;
  onToggleStar: (id: string) => void;
  onDeleteThread: (id: string) => void;
  onCreateNew: () => void;
}

export function MediaStudioPage({
  mediaFilter,
  threads,
  searchQuery,
  onChangeSearch,
  onSelectComposerMode,
  onShareThread,
  onToggleStar,
  onDeleteThread,
  onCreateNew,
}: MediaStudioPageProps) {
  const navigate = useNavigate();
  const filteredThreads = useMemo(
    () => threads.filter((t) => t.resolvedMediaType === mediaFilter),
    [threads, mediaFilter],
  );

  const isSong = mediaFilter === 'song';
  const Icon = isSong ? Music : Film;

  return (
    <div className="flex-1">
      <div className="max-w-[1260px] mx-auto px-3.5 sm:px-8 pt-2 pb-1">
        <div className="rounded-2xl border border-[#ECEEF2] dark:border-[#252A36] bg-[#FAF5FF]/60 dark:bg-[#2E1065]/30 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[13px] text-[#581C87] dark:text-[#DDD6FE]">
            <Icon className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
            <span>
              Composer pre-set to <strong>{isSong ? 'Song' : 'Film'}</strong> mode.
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              onSelectComposerMode(mediaFilter);
              void navigate('/');
            }}
            className="rounded-lg bg-[#0F1117] dark:bg-white text-white dark:text-[#0F1117] px-3 py-1.5 text-[12.5px] font-medium hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] cursor-pointer"
          >
            Open {isSong ? 'Song' : 'Film'} Composer →
          </button>
        </div>
      </div>

      <HistoryView
        title={isSong ? 'Song Release Kits' : 'Film & Video Kits'}
        subtitle={
          isSong
            ? 'Past YouTube packaging generated for tracks, singles, and audio.'
            : 'Past YouTube packaging generated for short films, essays, and trailers.'
        }
        threads={filteredThreads}
        searchQuery={searchQuery}
        onChangeSearch={onChangeSearch}
        onOpenThread={(id) => void navigate(`/kit/${id}`)}
        onShareThread={onShareThread}
        onToggleStar={onToggleStar}
        onDeleteThread={onDeleteThread}
        onCreateNew={onCreateNew}
      />
    </div>
  );
}
