import { Film, Hash, Keyboard, Music, Sparkles, X } from 'lucide-react';

interface HelpModalProps {
  open: boolean;
  onClose: () => void;
}

export function HelpModal({ open, onClose }: HelpModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[2px] p-3 sm:p-4">
      <div className="w-full max-w-[460px] max-h-[90dvh] overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_20px_60px_rgba(17,24,39,0.18)]">
        <div className="px-5 py-4 border-b border-[#ECEEF2] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#F3E8FF] text-[#7C3AED] flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-[15px] font-semibold text-[#111827]">Idea Machine Guide</h2>
              <p className="text-[11.5px] text-[#6B7280]">Song &amp; Film YouTube Release Packaging</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-3.5 text-[13px] text-[#374151]">
          <div className="flex items-start gap-3">
            <Music className="w-4 h-4 text-[#7C3AED] mt-0.5 shrink-0" />
            <p>
              <strong>Song or Film Input:</strong> Enter a track concept, genre, film logline, or attach lyrics/script notes via <strong>Attach</strong>. Leave format on <strong>Auto</strong> or lock to <strong>Song</strong> / <strong>Film</strong>.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Hash className="w-4 h-4 text-[#7C3AED] mt-0.5 shrink-0" />
            <p>
              <strong>SEO Chapters Toggle:</strong> Enable the purple switch to generate timestamp chapters, a pinned comment prompt, and a thumbnail hook line.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Film className="w-4 h-4 text-[#7C3AED] mt-0.5 shrink-0" />
            <p>
              <strong>Live YouTube Preview:</strong> Click any of the 5 generated titles to preview how your title, top 3 hashtags, and description look on YouTube.
            </p>
          </div>
          <div className="flex items-start gap-3 rounded-xl bg-[#F9FAFB] border border-[#ECEEF2] p-3">
            <Keyboard className="w-4 h-4 text-[#6B7280] mt-0.5 shrink-0" />
            <div className="text-[12px] text-[#4B5563] space-y-1">
              <p><strong>Enter</strong> — Generate release kit</p>
              <p><strong>Shift + Enter</strong> — New line in prompt</p>
              <p><strong>Ctrl / Cmd + K</strong> — Search past release kits</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
