import type { MediaType, WritingStyle } from '../types/idea';

export const WRITING_STYLES: WritingStyle[] = [
  'Viral & Punchy',
  'Cinematic & Poetic',
  'Minimal & Aesthetic',
  'Storytelling & Deep',
  'Hype & Trailer',
];

export interface ExamplePromptPreset {
  id: string;
  prompt: string;
  mediaType: MediaType;
  style: WritingStyle;
  iconName: 'music' | 'clapperboard' | 'headphones' | 'film';
}

export const EXAMPLE_PROMPTS: ExamplePromptPreset[] = [
  {
    id: 'ex-song-1',
    prompt: 'Late-night synthwave single about driving through neon rain alone',
    mediaType: 'song',
    style: 'Minimal & Aesthetic',
    iconName: 'music',
  },
  {
    id: 'ex-film-1',
    prompt: 'Sci-fi short film about a memory archivist erasing his own past',
    mediaType: 'film',
    style: 'Cinematic & Poetic',
    iconName: 'clapperboard',
  },
  {
    id: 'ex-song-2',
    prompt: 'Acoustic indie-folk ballad on leaving your hometown behind at 22',
    mediaType: 'song',
    style: 'Storytelling & Deep',
    iconName: 'headphones',
  },
  {
    id: 'ex-film-2',
    prompt: 'Video essay breaking down how silent frames build tension in thrillers',
    mediaType: 'film',
    style: 'Viral & Punchy',
    iconName: 'film',
  },
];
