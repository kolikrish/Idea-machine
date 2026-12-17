import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Menu, Plus, Search, Share2, Sparkles } from 'lucide-react';
import { hasEnvKeyForModel, MODEL_OPTIONS } from '../services/aiService';
import type { AppSettings, ModelOptionId } from '../types/idea';

interface TopHeaderProps {
  settings: AppSettings;
  onOpenMobileMenu: () => void;
  onSelectModel: (modelId: ModelOptionId) => void;
  onOpenSearch: () => void;
  onOpenShare?: () => void;
  onNewThread: () => void;
}

export function TopHeader({
  settings,
  onOpenMobileMenu,
  onSelectModel,
  onOpenSearch,
  onOpenShare,
  onNewThread,
}: TopHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const activeModel = MODEL_OPTIONS.find((m) => m.id === settings.selectedModel) ?? MODEL_OPTIONS[0];
  const isLiveEnv = hasEnvKeyForModel();

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  return (
    <header className="h-14 sm:h-16 px-3 sm:px-7 flex items-center justify-between gap-2 bg-white/90 backdrop-blur-sm shrink-0 z-10 border-b border-[#F3F4F6] sm:border-b-0">
      {/* Left: Mobile Menu button + Model dropdown pill */}
      <div className="flex items-center gap-2 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="md:hidden w-9 h-9 rounded-xl border border-[#E5E7EB] bg-white flex items-center justify-center text-[#374151] hover:bg-[#F9FAFB] shrink-0 cursor-pointer"
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="relative min-w-0" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl border border-[#E5E7EB] bg-white px-2.5 sm:px-3 py-1.5 text-[12.5px] sm:text-[13px] font-medium text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:bg-[#F9FAFB] transition-colors cursor-pointer max-w-full"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#111827] shrink-0" strokeWidth={2} />
            <span className="truncate max-w-[125px] sm:max-w-none">{activeModel.label}</span>
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${isLiveEnv ? 'bg-emerald-500' : 'bg-amber-500'}`}
              title={isLiveEnv ? 'API key loaded from .env' : 'Add API key in .env to enable generation'}
            />
            <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
          </button>

          {menuOpen && (
            <div className="absolute left-0 mt-2 w-[min(310px,calc(100vw-24px))] rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_14px_40px_rgba(17,24,39,0.1)] p-1.5 z-40">
              <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                Select AI Engine
              </div>
              <div className="space-y-0.5">
                {MODEL_OPTIONS.map((option) => {
                  const selected = option.id === settings.selectedModel;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        onSelectModel(option.id);
                        setMenuOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-2 rounded-xl flex items-start justify-between gap-2 transition-colors cursor-pointer ${
                        selected ? 'bg-[#F5F3FF]' : 'hover:bg-[#F9FAFB]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] font-medium text-[#111827]">{option.label}</span>
                          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-[#F3F4F6] text-[#4B5563]">
                            {option.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6B7280] mt-0.5 leading-snug">{option.description}</p>
                      </div>
                      {selected && <Check className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
              </div>
              <div className="mt-1.5 pt-1.5 border-t border-[#F3F4F6] px-2.5 py-1 text-[11px] text-[#6B7280] flex items-center justify-between">
                <span>{isLiveEnv ? 'API key active via .env' : 'Missing .env API key'}</span>
                <span className={`w-2 h-2 rounded-full ${isLiveEnv ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right: Search ideas, Share (when on kit), + New Idea */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenSearch}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-2.5 sm:px-3 py-1.5 text-[13px] font-medium text-[#374151] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:bg-[#F9FAFB] transition-colors cursor-pointer"
          title="Search past ideas (Ctrl+K)"
        >
          <Search className="w-3.5 h-3.5 text-[#6B7280]" />
          <span className="hidden sm:inline">Search ideas</span>
        </button>

        {onOpenShare && (
          <button
            type="button"
            onClick={onOpenShare}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDD6FE] bg-[#FAF5FF] hover:bg-[#F3E8FF] px-2.5 sm:px-3 py-1.5 text-[13px] font-medium text-[#6D28D9] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors cursor-pointer"
            title="Share Release Kit via Email, WhatsApp, or more"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Share</span>
          </button>
        )}

        <button
          type="button"
          onClick={onNewThread}
          className="inline-flex items-center gap-1 sm:gap-1.5 rounded-xl bg-[#0F1117] hover:bg-[#1F2937] px-2.5 sm:px-3.5 py-1.5 text-[12.5px] sm:text-[13px] font-medium text-white shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
          <span className="sm:hidden">New</span>
          <span className="hidden sm:inline">New Idea</span>
        </button>
      </div>
    </header>
  );
}
