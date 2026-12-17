import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { HistoryView } from '../components/HistoryView';
import type { IdeaThread } from '../types/idea';

interface SavedKitsPageProps {
  threads: IdeaThread[];
  searchQuery: string;
  onChangeSearch: (value: string) => void;
  onShareThread: (thread: IdeaThread) => void;
  onToggleStar: (id: string) => void;
  onDeleteThread: (id: string) => void;
  onCreateNew: () => void;
}

export function SavedKitsPage({
  threads,
  searchQuery,
  onChangeSearch,
  onShareThread,
  onToggleStar,
  onDeleteThread,
  onCreateNew,
}: SavedKitsPageProps) {
  const navigate = useNavigate();
  const savedThreads = useMemo(() => threads.filter((t) => t.starred), [threads]);

  return (
    <HistoryView
      title="Saved Release Kits"
      subtitle="Your bookmarked YouTube titles, descriptions, and hashtags."
      threads={savedThreads}
      searchQuery={searchQuery}
      onChangeSearch={onChangeSearch}
      onOpenThread={(id) => void navigate(`/kit/${id}`)}
      onShareThread={onShareThread}
      onToggleStar={onToggleStar}
      onDeleteThread={onDeleteThread}
      onCreateNew={onCreateNew}
    />
  );
}
