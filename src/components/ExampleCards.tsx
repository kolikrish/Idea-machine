import { Clapperboard, Film, Headphones, Music } from 'lucide-react';
import { EXAMPLE_PROMPTS, type ExamplePromptPreset } from '../data/presets';

const ICON_MAP = {
  music: Music,
  clapperboard: Clapperboard,
  headphones: Headphones,
  film: Film,
} as const;

interface ExampleCardsProps {
  onSelectExample: (example: ExamplePromptPreset) => void;
}

export function ExampleCards({ onSelectExample }: ExampleCardsProps) {
  return (
    <section className="w-full mt-6 sm:mt-9">
      <h2 className="text-[11.5px] font-semibold tracking-[0.07em] uppercase text-[#4B5563] dark:text-[#9CA3AF] mb-3 px-0.5">
        Get started with an example below
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
        {EXAMPLE_PROMPTS.map((item) => {
          const Icon = ICON_MAP[item.iconName];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectExample(item)}
              className="group text-left rounded-[16px] border border-[#ECEEF2] dark:border-[#1F2430] bg-[#F9FAFB] dark:bg-[#13161F] hover:bg-white dark:hover:bg-[#1A1E29] hover:border-[#DDD6FE] dark:hover:border-[#6D28D9]/70 hover:shadow-[0_8px_24px_rgba(124,58,237,0.06)] dark:hover:shadow-[0_8px_24px_rgba(124,58,237,0.18)] p-3.5 sm:p-4 min-h-[86px] sm:min-h-[124px] flex flex-col justify-between transition-all cursor-pointer"
            >
              <p className="text-[13.5px] leading-[1.5] text-[#374151] dark:text-[#D1D5DB] group-hover:text-[#111827] dark:group-hover:text-white font-medium">
                {item.prompt}
              </p>
              <div className="pt-4 flex items-center justify-between">
                <Icon
                  className="w-4 h-4 text-[#4B5563] dark:text-[#9CA3AF] group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] transition-colors"
                  strokeWidth={1.8}
                />
                <span className="text-[10.5px] font-medium text-[#9CA3AF] group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] opacity-0 group-hover:opacity-100 transition-opacity">
                  Try →
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
