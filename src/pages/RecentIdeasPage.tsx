import { useNavigate } from 'react-router-dom';
import { HistoryView } from '../components/HistoryView';
import type { IdeaThread } from '../types/idea';

interface RecentIdeasPageProps {
  threads: IdeaThread[];
  searchQuery: string;
  onChangeSearch: (value: string) => void;
  onShareThread: (thread: IdeaThread) => void;
  onToggleStar: (id: string) => void;
  onDeleteThread: (id: string) => void;
  onCreateNew: () => void;
}

export function RecentIdeasPage({
  threads,
  searchQuery,
  onChangeSearch,
  onShareThread,
  onToggleStar,
  onDeleteThread,
  onCreateNew,
}: RecentIdeasPageProps) {
  const navigate = useNavigate();

  return (
    <HistoryView
      title="Recent Idea Threads"
      subtitle="Browse and reopen any song or film YouTube kit you generated."
      threads={threads}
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
