import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Menu, Plus, Search, Share2, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { hasEnvKeyForModel, MODEL_OPTIONS } from '../services/aiService';
import type { AppSettings, ModelOptionId } from '../types/idea';
import { AnimatedThemeToggler } from './ui/theme-btn';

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
  const { theme, setTheme } = useTheme();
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
    <header className="h-14 sm:h-16 px-3 sm:px-7 flex items-center justify-between gap-2 bg-white/90 dark:bg-[#09090B]/90 backdrop-blur-sm shrink-0 z-10 border-b border-[#F3F4F6] dark:border-[#1F2430] sm:border-b-0">
      {/* Left: Mobile Menu button + Model dropdown pill */}
      <div className="flex items-center gap-2 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="md:hidden w-9 h-9 rounded-xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] flex items-center justify-center text-[#374151] dark:text-[#E5E7EB] hover:bg-[#F9FAFB] dark:hover:bg-[#1C202B] shrink-0 cursor-pointer"
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="relative min-w-0" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] px-2.5 sm:px-3 py-1.5 text-[12.5px] sm:text-[13px] font-medium text-[#111827] dark:text-[#F3F4F6] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:bg-[#F9FAFB] dark:hover:bg-[#1C202B] transition-colors cursor-pointer max-w-full"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#111827] dark:text-[#A78BFA] shrink-0" strokeWidth={2} />
            <span className="truncate max-w-[115px] sm:max-w-none">{activeModel.label}</span>
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${isLiveEnv ? 'bg-emerald-500' : 'bg-amber-500'}`}
              title={isLiveEnv ? 'API key loaded from .env' : 'Add API key in .env to enable generation'}
            />
            <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] dark:text-[#9CA3AF] shrink-0" />
          </button>

          {menuOpen && (
            <div className="absolute left-0 mt-2 w-[min(310px,calc(100vw-24px))] rounded-2xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] shadow-[0_14px_40px_rgba(17,24,39,0.1)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.5)] p-1.5 z-40">
              <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] dark:text-[#9CA3AF]">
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
                        selected
                          ? 'bg-[#F5F3FF] dark:bg-[#7C3AED]/18'
                          : 'hover:bg-[#F9FAFB] dark:hover:bg-[#1C202B]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] font-medium text-[#111827] dark:text-[#F9FAFB]">
                            {option.label}
                          </span>
                          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-[#F3F4F6] dark:bg-[#232836] text-[#4B5563] dark:text-[#D1D5DB]">
                            {option.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF] mt-0.5 leading-snug">
                          {option.description}
                        </p>
                      </div>
                      {selected && <Check className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA] shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
              </div>
              <div className="mt-1.5 pt-1.5 border-t border-[#F3F4F6] dark:border-[#232836] px-2.5 py-1 text-[11px] text-[#6B7280] dark:text-[#9CA3AF] flex items-center justify-between">
                <span>{isLiveEnv ? 'API key active via .env' : 'Missing .env API key'}</span>
                <span className={`w-2 h-2 rounded-full ${isLiveEnv ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right: Search ideas, Theme toggle, Share (when on kit), + New Idea */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenSearch}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] px-2.5 sm:px-3 py-1.5 text-[13px] font-medium text-[#374151] dark:text-[#E5E7EB] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:bg-[#F9FAFB] dark:hover:bg-[#1C202B] transition-colors cursor-pointer"
          title="Search past ideas (Ctrl+K)"
        >
          <Search className="w-3.5 h-3.5 text-[#6B7280] dark:text-[#9CA3AF]" />
          <span className="hidden sm:inline">Search ideas</span>
        </button>

        {onOpenShare && (
          <button
            type="button"
            onClick={onOpenShare}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDD6FE] dark:border-[#5B21B6] bg-[#FAF5FF] dark:bg-[#2E1065]/50 hover:bg-[#F3E8FF] dark:hover:bg-[#4C1D95]/60 px-2.5 sm:px-3 py-1.5 text-[13px] font-medium text-[#6D28D9] dark:text-[#DDD6FE] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors cursor-pointer"
            title="Share Release Kit via Email, WhatsApp, or more"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Share</span>
          </button>
        )}

        <AnimatedThemeToggler
          theme={theme}
          onThemeChange={setTheme}
          variant="circle"
          duration={450}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] text-[#374151] dark:text-[#E5E7EB] hover:bg-[#F9FAFB] dark:hover:bg-[#1C202B] flex items-center justify-center shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors cursor-pointer [&>svg]:w-4 [&>svg]:h-4"
        />

        <button
          type="button"
          onClick={onNewThread}
          className="inline-flex items-center gap-1 sm:gap-1.5 rounded-xl bg-[#0F1117] dark:bg-white hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] px-2.5 sm:px-3.5 py-1.5 text-[12.5px] sm:text-[13px] font-medium text-white dark:text-[#0F1117] shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
          <span className="sm:hidden">New</span>
          <span className="hidden sm:inline">New Idea</span>
        </button>
      </div>
    </header>
  );
}
