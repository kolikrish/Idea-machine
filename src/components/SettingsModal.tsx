import { useState } from 'react';
import { Check, SlidersHorizontal, X } from 'lucide-react';
import { getEnvApiKey, MODEL_OPTIONS } from '../services/aiService';
import type { AppSettings, ModelOptionId } from '../types/idea';

interface SettingsModalProps {
  open: boolean;
  settings: AppSettings;
  onClose: () => void;
  onSave: (next: AppSettings) => void;
}

export function SettingsModal({ open, settings, onClose, onSave }: SettingsModalProps) {
  const [userName, setUserName] = useState(settings.userName);
  const [selectedModel, setSelectedModel] = useState<ModelOptionId>(settings.selectedModel);

  if (!open) return null;

  const envGemini = Boolean(getEnvApiKey());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      userName: userName.trim() || 'Creator',
      selectedModel,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-3 sm:p-4">
      <div className="w-full max-w-[440px] max-h-[90dvh] overflow-y-auto rounded-2xl border border-[#E5E7EB] dark:border-[#252A36] bg-white dark:bg-[#141720] shadow-[0_20px_60px_rgba(17,24,39,0.18)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
        <div className="px-5 py-4 border-b border-[#ECEEF2] dark:border-[#232836] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#F3E8FF] dark:bg-[#7C3AED]/20 text-[#7C3AED] dark:text-[#A78BFA] flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-[15px] font-semibold text-[#111827] dark:text-[#F9FAFB]">
                Studio Preferences
              </h2>
              <p className="text-[11.5px] text-[#6B7280] dark:text-[#9CA3AF]">
                Personalize your workspace &amp; default model
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-[#F3F4F6] dark:hover:bg-[#1C202B] flex items-center justify-center text-[#6B7280] dark:text-[#9CA3AF] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label
              htmlFor="pref-user-name"
              className="block text-[12px] font-semibold text-[#374151] dark:text-[#D1D5DB] mb-1"
            >
              Creator Display Name
            </label>
            <input
              id="pref-user-name"
              name="userName"
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Creator"
              className="w-full rounded-xl border border-[#E5E7EB] dark:border-[#252A36] bg-[#F9FAFB] dark:bg-[#0D0F14] px-3 py-2 text-[13px] text-[#111827] dark:text-[#F3F4F6] focus:outline-none focus:bg-white dark:focus:bg-[#0D0F14] focus:border-[#A78BFA]"
            />
          </div>

          <div>
            <label
              htmlFor="pref-model"
              className="block text-[12px] font-semibold text-[#374151] dark:text-[#D1D5DB] mb-1"
            >
              Active AI Model
            </label>
            <select
              id="pref-model"
              name="selectedModel"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value as ModelOptionId)}
              className="w-full rounded-xl border border-[#E5E7EB] dark:border-[#252A36] bg-[#F9FAFB] dark:bg-[#0D0F14] px-3 py-2 text-[13px] text-[#111827] dark:text-[#F3F4F6] focus:outline-none focus:bg-white dark:focus:bg-[#0D0F14] focus:border-[#A78BFA]"
            >
              {MODEL_OPTIONS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label} ({m.badge})
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl bg-[#F9FAFB] dark:bg-[#0D0F14] border border-[#ECEEF2] dark:border-[#252A36] p-3.5 space-y-1.5 text-[12px]">
            <p className="font-semibold text-[#374151] dark:text-[#E5E7EB]">Environment API Status (.env)</p>
            <div className="flex items-center justify-between text-[#6B7280] dark:text-[#9CA3AF]">
              <span>VITE_GEMINI_API_KEY</span>
              <span
                className={
                  envGemini
                    ? 'text-emerald-700 dark:text-emerald-400 font-medium inline-flex items-center gap-1'
                    : 'text-[#9CA3AF]'
                }
              >
                {envGemini ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Configured
                  </>
                ) : (
                  'Not configured in .env'
                )}
              </span>
            </div>
          </div>

          <div className="pt-1 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl text-[13px] font-medium text-[#4B5563] dark:text-[#9CA3AF] hover:bg-[#F3F4F6] dark:hover:bg-[#1C202B] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#0F1117] dark:bg-white hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] text-white dark:text-[#0F1117] text-[13px] font-medium cursor-pointer"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
