import { Loader2 } from 'lucide-react';
import { ExampleCards } from '../components/ExampleCards';
import { PromptComposer } from '../components/PromptComposer';
import { PurpleOrb } from '../components/PurpleOrb';
import type { ExamplePromptPreset } from '../data/presets';
import type { MediaType, WritingStyle } from '../types/idea';

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

interface HomePageProps {
  userName: string;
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
  onSelectExample: (example: ExamplePromptPreset) => void;
}

export function HomePage({
  userName,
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
  onSelectExample,
}: HomePageProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-start sm:justify-center px-3.5 sm:px-8 pb-10 pt-6 sm:pt-4">
      <div className="w-full max-w-[960px] mx-auto flex flex-col items-center">
        <div className="mb-4 sm:mb-5">
          <PurpleOrb size="lg" isSpinning={isLoading} />
        </div>

        <h1 className="text-center font-display text-[28px] sm:text-[42px] leading-[1.18] font-normal text-[#111827] dark:text-[#F9FAFB] mb-5 sm:mb-7">
          <span className="block">
            {getTimeGreeting()}, {userName}
          </span>
          <span className="block mt-0.5">
            What&apos;s on{' '}
            <span className="bg-gradient-to-r from-[#8B5CF6] via-[#9333EA] to-[#A855F7] dark:from-[#A78BFA] dark:via-[#C084FC] dark:to-[#E879F9] bg-clip-text text-transparent">
              your mind?
            </span>
          </span>
        </h1>

        <PromptComposer
          topic={topic}
          onChangeTopic={onChangeTopic}
          attachedContext={attachedContext}
          attachedLabel={attachedLabel}
          onAttachContext={onAttachContext}
          onClearContext={onClearContext}
          mediaType={mediaType}
          onChangeMediaType={onChangeMediaType}
          writingStyle={writingStyle}
          onChangeWritingStyle={onChangeWritingStyle}
          seoBoost={seoBoost}
          onToggleSeoBoost={onToggleSeoBoost}
          isLoading={isLoading}
          onSubmit={onSubmit}
        />

        {isLoading && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#DDD6FE] dark:border-[#5B21B6] bg-[#FAF5FF] dark:bg-[#2E1065]/50 px-3.5 py-1.5 text-[12.5px] font-medium text-[#6D28D9] dark:text-[#DDD6FE]">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>Crafting YouTube titles, description &amp; hashtags...</span>
          </div>
        )}

        <ExampleCards onSelectExample={onSelectExample} />
      </div>
    </div>
  );
}
