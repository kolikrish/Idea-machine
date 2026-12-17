export type MediaType = 'auto' | 'song' | 'film';

export type ResolvedMediaType = 'song' | 'film';

export type WritingStyle =
  | 'Viral & Punchy'
  | 'Cinematic & Poetic'
  | 'Minimal & Aesthetic'
  | 'Storytelling & Deep'
  | 'Hype & Trailer';

export type ModelOptionId =
  | 'gemini-4-hydrogen'
  | 'gemini-4-neon'
  | 'gemini-3.5-flash-lite'
  | 'gemini-3.1-flash-lite';

export interface ModelOption {
  id: ModelOptionId;
  label: string;
  provider: 'gemini';
  badge: string;
  description: string;
}

export interface YouTubeTitleOption {
  title: string;
  angle: string;
  hookReason: string;
}

export interface YouTubeKitResult {
  detectedMediaType: ResolvedMediaType;
  titles: YouTubeTitleOption[];
  description: string;
  hashtags: string[];
  tags: string[];
  pinnedComment?: string;
  chapters?: string[];
  thumbnailHook?: string;
}

export interface IdeaThread {
  id: string;
  topic: string;
  attachedContext?: string;
  mediaType: MediaType;
  resolvedMediaType: ResolvedMediaType;
  writingStyle: WritingStyle;
  seoBoost: boolean;
  modelId: ModelOptionId;
  providerUsed: 'gemini';
  result: YouTubeKitResult;
  selectedTitleIndex: number;
  starred: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface AppSettings {
  userName: string;
  selectedModel: ModelOptionId;
}
