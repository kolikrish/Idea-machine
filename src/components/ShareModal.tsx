import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MessageCircle,
  Send,
  Share2,
  X,
} from 'lucide-react';
import type { IdeaThread } from '../types/idea';
import { formatFullKitMarkdown, formatKitShareText } from '../utils/kitFormatters';

interface ShareModalProps {
  open: boolean;
  thread: IdeaThread | null;
  onClose: () => void;
}

export function ShareModal({ open, thread, onClose }: ShareModalProps) {
  const [includeAllTitles, setIncludeAllTitles] = useState(false);
  const [copied, setCopied] = useState(false);
  const [systemShared, setSystemShared] = useState(false);

  if (!open || !thread) return null;

  const selectedTitle =
    thread.result.titles[thread.selectedTitleIndex]?.title ?? thread.result.titles[0]?.title ?? thread.topic;
  const shareBody = formatKitShareText(thread, includeAllTitles);
  const mailtoUrl = `mailto:?subject=${encodeURIComponent(`YouTube Release Kit: ${selectedTitle}`)}&body=${encodeURIComponent(shareBody)}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareBody)}`;
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(shareBody)}`;
  const xTweetText = `${selectedTitle}\n\n${thread.result.hashtags.slice(0, 4).join(' ')}`;
  const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(xTweetText)}`;

  const supportsNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleNativeShare = async () => {
    if (!supportsNativeShare) return;
    try {
      await navigator.share({
        title: selectedTitle,
        text: shareBody,
      });
      setSystemShared(true);
      setTimeout(() => setSystemShared(false), 1800);
    } catch {
      // User cancelled share sheet
    }
  };

  const handleDownload = () => {
    const markdown = formatFullKitMarkdown(thread);
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    const slug = selectedTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 42);
    anchor.href = url;
    anchor.download = `${slug || 'youtube-release-kit'}.md`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const shareChannels = [
    {
      name: 'Email',
      subtitle: 'Open in your mail app',
      href: mailtoUrl,
      icon: Mail,
      accent: 'bg-blue-50 text-blue-600 border-blue-100',
    },
    {
      name: 'WhatsApp',
      subtitle: 'Send to chat or group',
      href: whatsappUrl,
      icon: MessageCircle,
      accent: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      external: true,
    },
    {
      name: 'Telegram',
      subtitle: 'Share to channel or contact',
      href: telegramUrl,
      icon: Send,
      accent: 'bg-sky-50 text-sky-600 border-sky-100',
      external: true,
    },
    {
      name: 'X (Twitter)',
      subtitle: 'Post title & top hashtags',
      href: xUrl,
      icon: ExternalLink,
      accent: 'bg-gray-100 text-gray-800 border-gray-200',
      external: true,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-3 sm:p-4">
      <div className="w-full max-w-[540px] max-h-[90dvh] overflow-y-auto rounded-2xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] shadow-[0_24px_64px_rgba(17,24,39,0.18)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
        <div className="px-5 py-4 border-b border-[#ECEEF2] dark:border-[#232836] flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#F3E8FF] dark:bg-[#7C3AED]/20 text-[#7C3AED] dark:text-[#A78BFA] flex items-center justify-center shrink-0">
              <Share2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-[15.5px] font-semibold text-[#111827] dark:text-[#F9FAFB]">
                Share Release Kit
              </h2>
              <p className="text-[12.5px] text-[#4B5563] dark:text-[#9CA3AF] truncate max-w-[360px]">
                {selectedTitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-[#F3F4F6] dark:hover:bg-[#1C202B] flex items-center justify-center text-[#6B7280] dark:text-[#9CA3AF] cursor-pointer shrink-0"
            aria-label="Close share modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Option toggle */}
          <label className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] dark:border-[#252A36] bg-[#F9FAFB] dark:bg-[#0D0F14] px-3.5 py-2.5 cursor-pointer">
            <div>
              <span className="text-[13px] font-semibold text-[#111827] dark:text-[#F9FAFB] block">
                Include all 5 title options
              </span>
              <span className="text-[12px] text-[#4B5563] dark:text-[#9CA3AF]">
                When off, shares only your currently selected YouTube title + description &amp; hashtags.
              </span>
            </div>
            <input
              type="checkbox"
              checked={includeAllTitles}
              onChange={(e) => setIncludeAllTitles(e.target.checked)}
              className="w-4 h-4 accent-[#7C3AED] cursor-pointer shrink-0"
            />
          </label>

          {/* Direct Share Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {shareChannels.map((channel) => {
              const Icon = channel.icon;
              return (
                <a
                  key={channel.name}
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className="group rounded-xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#1A1E29] hover:border-[#C4B5FD] dark:hover:border-[#7C3AED] hover:bg-[#FAF5FF]/50 dark:hover:bg-[#7C3AED]/15 p-3 flex items-center gap-3 transition-all"
                >
                  <span
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${channel.accent}`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-semibold text-[#111827] dark:text-[#F9FAFB] group-hover:text-[#6D28D9] dark:group-hover:text-[#DDD6FE]">
                      {channel.name}
                    </p>
                    <p className="text-[12px] text-[#4B5563] dark:text-[#9CA3AF] truncate">{channel.subtitle}</p>
                  </div>
                </a>
              );
            })}
          </div>

          {/* System share, Download, Copy */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {supportsNativeShare && (
              <button
                type="button"
                onClick={() => void handleNativeShare()}
                className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] px-3.5 py-2.5 text-[13px] font-medium text-white transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>{systemShared ? 'Shared!' : 'More Apps...'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleDownload}
              className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] dark:border-[#2A3040] bg-white dark:bg-[#1A1E29] hover:bg-[#F9FAFB] dark:hover:bg-[#232836] px-3.5 py-2.5 text-[13px] font-medium text-[#111827] dark:text-[#F3F4F6] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#4B5563] dark:text-[#9CA3AF]" />
              <span>Download .md</span>
            </button>

            <button
              type="button"
              onClick={() => void handleCopy()}
              className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F1117] dark:bg-white hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] px-3.5 py-2.5 text-[13px] font-medium text-white dark:text-[#0F1117] transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span>{copied ? 'Copied Text' : 'Copy Text'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
