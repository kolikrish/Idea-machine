import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ChevronDown,
  FileText,
  Film,
  Loader2,
  Music,
  Paperclip,
  X,
} from 'lucide-react';
import { WRITING_STYLES } from '../data/presets';
import type { MediaType, WritingStyle } from '../types/idea';

interface PromptComposerProps {
  topic: string;
  onChangeTopic: (value: string) => void;
  attachedContext: string;
  attachedLabel: string;
  onAttachContext: (label: string, text: string) => void;
  onClearContext: () => void;
  mediaType: MediaType;
  onChangeMediaType: (type: MediaType) => void;
  writingStyle: WritingStyle;
  onChangeWritingStyle: (style: WritingStyle) => void;
  seoBoost: boolean;
  onToggleSeoBoost: () => void;
  isLoading: boolean;
  onSubmit: () => void;
}

export function PromptComposer({
  topic,
  onChangeTopic,
  attachedContext,
  attachedLabel,
  onAttachContext,
  onClearContext,
  mediaType,
  onChangeMediaType,
  writingStyle,
  onChangeWritingStyle,
  seoBoost,
  onToggleSeoBoost,
  isLoading,
  onSubmit,
}: PromptComposerProps) {
  const [styleMenuOpen, setStyleMenuOpen] = useState(false);
  const [attachModalOpen, setAttachModalOpen] = useState(false);
  const [draftContext, setDraftContext] = useState(attachedContext);
  const styleRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (styleRef.current && !styleRef.current.contains(e.target as Node)) {
        setStyleMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result.slice(0, 3500) : '';
      onAttachContext(file.name, content);
      setAttachModalOpen(false);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (topic.trim() && !isLoading) {
        onSubmit();
      }
    }
  };

  const canSubmit = topic.trim().length > 0 && !isLoading;

  return (
    <div className="relative w-full">
      <div className="rounded-[20px] border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] shadow-[0_8px_30px_rgba(17,24,39,0.05)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.45)] focus-within:border-[#C4B5FD] dark:focus-within:border-[#7C3AED] focus-within:shadow-[0_10px_36px_rgba(124,58,237,0.09)] transition-all">
        {/* Top textarea input */}
        <div className="px-4 pt-4 pb-2 flex items-start gap-2.5">
          <textarea
            id="idea-topic-input"
            name="topic"
            ref={textareaRef}
            value={topic}
            onChange={(e) => onChangeTopic(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
            placeholder="Describe your song or film topic to generate YouTube titles, description & hashtags..."
            className="w-full resize-none bg-transparent text-[15px] leading-relaxed text-[#111827] dark:text-[#F9FAFB] placeholder:text-[#6B7280] dark:placeholder:text-[#6B7280] focus:outline-none min-h-[68px] max-h-[180px]"
          />
        </div>

        {/* Attached brief / lyrics chip */}
        {attachedContext && (
          <div className="px-4 pb-2 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5F3FF] dark:bg-[#7C3AED]/20 border border-[#DDD6FE] dark:border-[#5B21B6] px-2.5 py-1 text-[12px] text-[#6D28D9] dark:text-[#DDD6FE] font-medium">
              <FileText className="w-3.5 h-3.5" />
              <span className="truncate max-w-[240px]">{attachedLabel || 'Lyrics / Brief attached'}</span>
              <button
                type="button"
                onClick={onClearContext}
                className="hover:text-[#4C1D95] dark:hover:text-white cursor-pointer"
                aria-label="Remove attached context"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          </div>
        )}

        {/* Bottom toolbar matching reference card */}
        <div className="px-3 sm:px-3.5 pb-3 pt-1.5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 sm:gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {/* Attach button */}
            <button
              type="button"
              onClick={() => {
                setDraftContext(attachedContext);
                setAttachModalOpen((prev) => !prev);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] dark:border-[#272C38] bg-white dark:bg-[#1A1E29] hover:bg-[#F9FAFB] dark:hover:bg-[#232836] px-3 py-1.5 text-[13px] font-medium text-[#374151] dark:text-[#E5E7EB] transition-colors cursor-pointer"
            >
              <Paperclip className="w-3.5 h-3.5 text-[#4B5563] dark:text-[#9CA3AF]" />
              <span>Attach</span>
            </button>

            {/* Song / Film / Auto pill toggle */}
            <div
              className="inline-flex items-center rounded-xl border border-[#E5E7EB] dark:border-[#272C38] bg-[#F9FAFB] dark:bg-[#0D0F14] p-0.5"
              role="group"
              aria-label="Media Type"
            >
              {(
                [
                  { id: 'auto', label: 'Auto' },
                  { id: 'song', label: 'Song', icon: Music },
                  { id: 'film', label: 'Film', icon: Film },
                ] as const
              ).map((item) => {
                const active = mediaType === item.id;
                const Icon = 'icon' in item ? item.icon : null;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeMediaType(item.id)}
                    className={`inline-flex items-center gap-1 rounded-[9px] px-2.5 py-1 text-[12.5px] font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-[#232836] text-[#111827] dark:text-white shadow-2xs'
                        : 'text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F9FAFB]'
                    }`}
                  >
                    {Icon && (
                      <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#7C3AED] dark:text-[#A78BFA]' : ''}`} />
                    )}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Writing Styles dropdown */}
            <div className="relative" ref={styleRef}>
              <button
                type="button"
                onClick={() => setStyleMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] dark:border-[#272C38] bg-white dark:bg-[#1A1E29] hover:bg-[#F9FAFB] dark:hover:bg-[#232836] px-3 py-1.5 text-[13px] font-medium text-[#374151] dark:text-[#E5E7EB] transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#4B5563] dark:text-[#9CA3AF]" />
                <span>{writingStyle}</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#4B5563] dark:text-[#9CA3AF]" />
              </button>

              {styleMenuOpen && (
                <div className="absolute left-0 sm:left-0 bottom-full mb-2 w-52 max-w-[calc(100vw-48px)] rounded-xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] shadow-[0_12px_32px_rgba(17,24,39,0.12)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.5)] p-1 z-30">
                  {WRITING_STYLES.map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => {
                        onChangeWritingStyle(style);
                        setStyleMenuOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[12.5px] transition-colors cursor-pointer ${
                        writingStyle === style
                          ? 'bg-[#F5F3FF] dark:bg-[#7C3AED]/20 text-[#6D28D9] dark:text-[#DDD6FE] font-medium'
                          : 'text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F9FAFB] dark:hover:bg-[#1C202B]'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Purple toggle switch (SEO Boost) + Submit button */}
          <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto sm:ml-auto pt-2 sm:pt-0 border-t border-[#F3F4F6] dark:border-[#232836] sm:border-t-0">
            <button
              type="button"
              onClick={onToggleSeoBoost}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[#374151] dark:text-[#D1D5DB] cursor-pointer select-none"
              title="Include YouTube timestamp chapters, pinned comment CTA, and thumbnail hook"
            >
              <span
                className={`relative inline-flex h-[20px] w-[36px] items-center rounded-full transition-colors ${
                  seoBoost ? 'bg-[#7C3AED]' : 'bg-[#D1D5DB] dark:bg-[#2E3443]'
                }`}
              >
                <span
                  className={`inline-flex h-3.5 w-3.5 transform items-center justify-center rounded-full bg-white shadow-xs transition-transform ${
                    seoBoost ? 'translate-x-[18px]' : 'translate-x-[3px]'
                  }`}
                >
                  {seoBoost && <span className="w-1 h-1 rounded-full bg-[#7C3AED]" />}
                </span>
              </span>
              <span>SEO Chapters</span>
            </button>

            <button
              type="button"
              onClick={onSubmit}
              disabled={!canSubmit}
              aria-label="Generate YouTube Release Kit"
              className={`w-9 h-9 rounded-[11px] flex items-center justify-center transition-all ${
                canSubmit
                  ? 'bg-[#0F1117] dark:bg-white hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] text-white dark:text-[#0F1117] shadow-xs cursor-pointer'
                  : 'bg-[#E5E7EB] dark:bg-[#252A36] text-[#9CA3AF] dark:text-[#6B7280] cursor-not-allowed'
              }`}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ArrowUp className="w-4 h-4" strokeWidth={2.2} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Inline Attach Lyrics / Synopsis popover */}
      {attachModalOpen && (
        <div className="mt-2 rounded-2xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] shadow-[0_12px_32px_rgba(17,24,39,0.1)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.5)] p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[13px] font-semibold text-[#111827] dark:text-[#F9FAFB]">
              Attach Lyrics, Synopsis, or Credits
            </span>
            <button
              type="button"
              onClick={() => setAttachModalOpen(false)}
              className="text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <textarea
            id="idea-attach-context"
            name="attachedContext"
            value={draftContext}
            onChange={(e) => setDraftContext(e.target.value)}
            rows={3}
            placeholder="Paste chorus lyrics, film logline, cast/artist names, or mood notes..."
            className="w-full rounded-xl border border-[#E5E7EB] dark:border-[#252A36] bg-[#F9FAFB] dark:bg-[#0D0F14] p-2.5 text-[12.5px] text-[#111827] dark:text-[#F3F4F6] placeholder:text-[#9CA3AF] dark:placeholder:text-[#6B7280] focus:outline-none focus:border-[#A78BFA]"
          />
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.md,.srt,.lrc"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-[12px] font-medium text-[#7C3AED] dark:text-[#A78BFA] hover:text-[#6D28D9] dark:hover:text-[#C4B5FD] cursor-pointer"
              >
                Upload .txt / .md / .srt file
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAttachModalOpen(false)}
                className="px-3 py-1 rounded-lg text-[12px] text-[#6B7280] dark:text-[#9CA3AF] hover:bg-[#F3F4F6] dark:hover:bg-[#1C202B] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (draftContext.trim()) {
                    onAttachContext('Custom notes', draftContext.trim());
                  } else {
                    onClearContext();
                  }
                  setAttachModalOpen(false);
                }}
                className="px-3 py-1 rounded-lg bg-[#0F1117] dark:bg-white text-white dark:text-[#0F1117] text-[12px] font-medium hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] cursor-pointer"
              >
                Save Context
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
