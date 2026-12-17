import { useNavigate, useParams } from 'react-router-dom';
import { ReleaseKitView } from '../components/ReleaseKitView';
import type { IdeaThread } from '../types/idea';

interface KitDetailPageProps {
  threads: IdeaThread[];
  userName: string;
  isLoading: boolean;
  onSelectTitle: (threadId: string, index: number) => void;
  onUpdateDescription: (threadId: string, description: string) => void;
  onToggleStar: (threadId: string) => void;
  onRegenerate: (thread: IdeaThread) => void;
  onRefine: (thread: IdeaThread, instruction: string) => void;
  onOpenShare: (thread: IdeaThread) => void;
  onCopyFullKit: (thread: IdeaThread) => void;
  fullKitCopied: boolean;
}

export function KitDetailPage({
  threads,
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
}: KitDetailPageProps) {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const thread = threads.find((t) => t.id === id);

  if (!thread) {
    return (
      <div className="max-w-[720px] mx-auto px-5 py-16 text-center">
        <h2 className="text-[18px] font-semibold text-[#111827] dark:text-[#F9FAFB]">Release kit not found</h2>
        <p className="text-[13.5px] text-[#4B5563] dark:text-[#9CA3AF] mt-1 mb-5">
          This release kit may have been deleted or belongs to a different browser session.
        </p>
        <button
          type="button"
          onClick={() => void navigate('/')}
          className="rounded-xl bg-[#0F1117] dark:bg-white hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] px-4 py-2 text-[13px] font-medium text-white dark:text-[#0F1117] cursor-pointer"
        >
          Back to Studio Home
        </button>
      </div>
    );
  }

  return (
    <ReleaseKitView
      thread={thread}
      userName={userName}
      isLoading={isLoading}
      onSelectTitle={(idx) => onSelectTitle(thread.id, idx)}
      onUpdateDescription={(desc) => onUpdateDescription(thread.id, desc)}
      onToggleStar={() => onToggleStar(thread.id)}
      onRegenerate={() => onRegenerate(thread)}
      onRefine={(instruction) => onRefine(thread, instruction)}
      onOpenShare={() => onOpenShare(thread)}
      onCopyFullKit={() => onCopyFullKit(thread)}
      fullKitCopied={fullKitCopied}
    />
  );
}
