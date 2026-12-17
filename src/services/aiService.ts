import { GoogleGenAI } from '@google/genai';
import type {
  AppSettings,
  MediaType,
  ModelOption,
  ModelOptionId,
  ResolvedMediaType,
  WritingStyle,
  YouTubeKitResult,
} from '../types/idea';

export const MODEL_OPTIONS: ModelOption[] = [
  {
    id: 'gemini-4-hydrogen',
    label: 'Gemini 4 Hydrogen',
    provider: 'gemini',
    badge: 'Balanced',
    description: 'Fast, creative YouTube titles & descriptions via Google Gemini',
  },
  {
    id: 'gemini-4-neon',
    label: 'Gemini 4 Neon',
    provider: 'gemini',
    badge: 'Pro',
    description: 'Frontier creative intelligence for nuanced hooks & film loglines',
  },
  {
    id: 'gemini-3.5-flash-lite',
    label: 'Gemini 3.5 Flash-Lite',
    provider: 'gemini',
    badge: 'Fast',
    description: 'Ultra-low-latency generation for rapid ideation',
  },
  {
    id: 'gemini-3.1-flash-lite',
    label: 'Gemini 3.1 Flash-Lite',
    provider: 'gemini',
    badge: 'Lite',
    description: 'High-throughput fallback model for lightweight tasks',
  },
];

export function getEnvApiKey(): string {
  return (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim() ?? '';
}

export function hasEnvKeyForModel(): boolean {
  return Boolean(getEnvApiKey());
}

export function resolveActiveKey(): { provider: 'gemini'; apiKey: string } {
  const key = getEnvApiKey();
  if (!key) {
    throw new Error(
      'Missing VITE_GEMINI_API_KEY in .env. Add your Google Gemini API key to .env and restart the dev server.',
    );
  }
  return { provider: 'gemini', apiKey: key };
}

export function inferMediaType(topic: string, requested: MediaType): ResolvedMediaType {
  if (requested === 'song' || requested === 'film') {
    return requested;
  }
  const lower = topic.toLowerCase();
  const filmHints = [
    'film',
    'movie',
    'cinema',
    'trailer',
    'short film',
    'documentary',
    'director',
    'scene',
    'screenplay',
    'score',
    'sci-fi',
    'thriller',
    'horror',
    'drama',
    'anime',
    'character',
    'ending explained',
    'cinematography',
  ];
  const songHints = [
    'song',
    'track',
    'album',
    'single',
    'ep',
    'lyrics',
    'chorus',
    'beat',
    'lo-fi',
    'lofi',
    'synthwave',
    'ballad',
    'rap',
    'hip-hop',
    'acoustic',
    'melody',
    'vocal',
    'music video',
    'remix',
    'indie',
  ];
  const filmScore = filmHints.reduce((acc, kw) => (lower.includes(kw) ? acc + 1 : acc), 0);
  const songScore = songHints.reduce((acc, kw) => (lower.includes(kw) ? acc + 1 : acc), 0);
  return filmScore > songScore ? 'film' : 'song';
}

const YOUTUBE_KIT_SCHEMA = {
  type: 'object',
  properties: {
    detectedMediaType: {
      type: 'string',
      enum: ['song', 'film'],
      description: 'Whether the topic is primarily a song/music release or a film/video project.',
    },
    titles: {
      type: 'array',
      minItems: 5,
      maxItems: 5,
      items: {
        type: 'object',
        properties: {
          title: {
            type: 'string',
            description: 'Clickworthy YouTube title under 75 characters.',
          },
          angle: {
            type: 'string',
            description: 'Short 2-3 word label for the title angle (e.g., Curiosity Hook, Emotional Lyric).',
          },
          hookReason: {
            type: 'string',
            description: 'One concise sentence explaining why this title performs well on YouTube.',
          },
        },
        required: ['title', 'angle', 'hookReason'],
      },
    },
    description: {
      type: 'string',
      description:
        'Ready-to-paste YouTube description with a strong 2-line above-the-fold hook, structured body, and clear credits/CTA placeholders.',
    },
    hashtags: {
      type: 'array',
      minItems: 8,
      maxItems: 12,
      items: {
        type: 'string',
        description: 'Hashtag starting with # and containing no spaces.',
      },
    },
    tags: {
      type: 'array',
      minItems: 8,
      maxItems: 14,
      items: {
        type: 'string',
        description: 'YouTube Studio search keyword tag without #.',
      },
    },
    pinnedComment: {
      type: 'string',
      description: 'An engaging pinned comment prompt to spark viewer replies.',
    },
    chapters: {
      type: 'array',
      items: {
        type: 'string',
        description: 'Timestamp chapter line like "00:00 Intro / Atmosphere".',
      },
    },
    thumbnailHook: {
      type: 'string',
      description: 'Short 2-5 word visual text overlay suggestion for the YouTube thumbnail.',
    },
  },
  required: ['detectedMediaType', 'titles', 'description', 'hashtags', 'tags'],
};

function buildSystemInstruction(
  mediaType: MediaType,
  writingStyle: WritingStyle,
  seoBoost: boolean,
): string {
  return [
    'You are an elite YouTube Creative Strategist & Release Packaging Director for musicians, filmmakers and creators.',
    'Your job is to transform a song or film topic into a high-converting, ready-to-publish YouTube Release Kit.',
    `Requested Media Format: ${mediaType === 'auto' ? 'Auto-detect whether this is a song or a film' : mediaType.toUpperCase()}.`,
    `Writing Style: ${writingStyle}.`,
    `SEO & Retention Boost: ${seoBoost ? 'ENABLED — include 4–6 realistic timestamp chapters, an engaging pinnedComment CTA, and a short thumbnailHook.' : 'STANDARD — keep output crisp and focused.'}`,
    'Rules:',
    '- Generate 5 distinct YouTube titles covering different audience angles (e.g., Emotional/Mood, Curiosity Hook, Search/SEO, Cinematic/Story, Minimalist). Keep most titles under 68 characters so they do not truncate on mobile.',
    '- Write a clean, authentic, copy-ready YouTube description: put the strongest 1-2 hook lines at the very top (above the fold), followed by story/context, clean spacing, and creator credit placeholders (e.g., Directed by / Produced by / Listen on) where helpful.',
    '- Return 8 to 12 hashtags, each starting with # with no spaces (mix 3 broad discovery tags + niche mood/genre tags).',
    '- Return 8 to 14 searchable YouTube Studio keyword tags (plain words/phrases without #).',
    '- Output strictly valid JSON matching the requested schema.',
  ].join('\n');
}

function buildUserPrompt(params: {
  topic: string;
  attachedContext?: string;
  refineInstruction?: string;
  previousResult?: YouTubeKitResult;
}): string {
  const parts = [`Topic / Concept:\n${params.topic.trim()}`];
  if (params.attachedContext?.trim()) {
    parts.push(`Additional Lyrics / Script / Brief Context:\n${params.attachedContext.trim()}`);
  }
  if (params.refineInstruction?.trim() && params.previousResult) {
    parts.push(
      `Previous Kit Summary:\nSelected title style: ${params.previousResult.titles.map((t) => t.title).join(' | ')}\n\nRefinement Request:\n${params.refineInstruction.trim()}`,
    );
  }
  return parts.join('\n\n');
}

function normalizeKitResult(raw: Partial<YouTubeKitResult>, fallbackType: ResolvedMediaType): YouTubeKitResult {
  const detectedMediaType: ResolvedMediaType =
    raw.detectedMediaType === 'film' || raw.detectedMediaType === 'song'
      ? raw.detectedMediaType
      : fallbackType;

  const titles = Array.isArray(raw.titles) && raw.titles.length > 0
    ? raw.titles.slice(0, 5).map((item, idx) => ({
        title: String(item?.title ?? `Untitled Concept #${idx + 1}`).trim(),
        angle: String(item?.angle ?? 'Creative Hook').trim(),
        hookReason: String(item?.hookReason ?? 'Optimized for YouTube click-through and viewer curiosity.').trim(),
      }))
    : [
        {
          title: 'Official Release — Watch Now',
          angle: 'Direct Release',
          hookReason: 'Clean, immediate release framing.',
        },
      ];

  const hashtags = Array.isArray(raw.hashtags)
    ? raw.hashtags
        .map((tag) => {
          const clean = String(tag).trim().replace(/\s+/g, '');
          return clean.startsWith('#') ? clean : `#${clean}`;
        })
        .filter((t) => t.length > 1)
    : [];

  const tags = Array.isArray(raw.tags)
    ? raw.tags.map((t) => String(t).replace(/^#/, '').trim()).filter(Boolean)
    : [];

  return {
    detectedMediaType,
    titles,
    description: String(raw.description ?? '').trim(),
    hashtags,
    tags,
    pinnedComment: raw.pinnedComment ? String(raw.pinnedComment).trim() : undefined,
    chapters: Array.isArray(raw.chapters) ? raw.chapters.map((c) => String(c).trim()).filter(Boolean) : undefined,
    thumbnailHook: raw.thumbnailHook ? String(raw.thumbnailHook).trim() : undefined,
  };
}

function extractJsonObject(text: string): Record<string, unknown> {
  const trimmed = text.trim();
  const fencedMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fencedMatch ? fencedMatch[1].trim() : trimmed;
  return JSON.parse(candidate) as Record<string, unknown>;
}

const FALLBACK_ORDER: ModelOptionId[] = [
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-4-hydrogen',
  'gemini-4-neon',
];

function isTransientOverloadError(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();
  return (
    msg.includes('503') ||
    msg.includes('429') ||
    msg.includes('high demand') ||
    msg.includes('unavailable') ||
    msg.includes('overloaded') ||
    msg.includes('resource_exhausted') ||
    msg.includes('rate limit')
  );
}

function formatGeminiError(err: unknown): Error {
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();
  if (lower.includes('429') || lower.includes('resource_exhausted') || lower.includes('rate limit')) {
    return new Error(
      'Gemini API rate limit reached (429 Too Many Requests). Please wait 20–30 seconds before trying again.',
    );
  }
  if (isTransientOverloadError(err)) {
    return new Error(
      'Gemini models are temporarily experiencing high demand (503). Fallback models were also busy — please wait a few seconds and try again.',
    );
  }
  try {
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]) as { error?: { message?: string } };
      if (parsed?.error?.message) {
        return new Error(parsed.error.message);
      }
    }
  } catch {
    // Keep raw message if JSON parsing fails
  }
  return err instanceof Error ? err : new Error(raw);
}

async function callGeminiModel(params: {
  ai: GoogleGenAI;
  modelId: ModelOptionId;
  mediaType: MediaType;
  writingStyle: WritingStyle;
  seoBoost: boolean;
  topic: string;
  attachedContext?: string;
  refineInstruction?: string;
  previousResult?: YouTubeKitResult;
}): Promise<YouTubeKitResult> {
  const response = await params.ai.interactions.create(
    {
      model: params.modelId,
      system_instruction: buildSystemInstruction(params.mediaType, params.writingStyle, params.seoBoost),
      input: buildUserPrompt(params),
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: YOUTUBE_KIT_SCHEMA,
      },
    },
    { maxRetries: 0 },
  );

  const text = response.output_text;
  if (!text) {
    throw new Error('Gemini returned an empty response. Please try again.');
  }
  const parsed = extractJsonObject(text);
  return normalizeKitResult(parsed as Partial<YouTubeKitResult>, inferMediaType(params.topic, params.mediaType));
}

async function generateWithGemini(params: {
  apiKey: string;
  modelId: ModelOptionId;
  mediaType: MediaType;
  writingStyle: WritingStyle;
  seoBoost: boolean;
  topic: string;
  attachedContext?: string;
  refineInstruction?: string;
  previousResult?: YouTubeKitResult;
}): Promise<{ result: YouTubeKitResult; modelUsed: ModelOptionId }> {
  // Disable SDK internal retries so fallback attempts do not burst past RPM limits (429).
  const ai = new GoogleGenAI({
    apiKey: params.apiKey,
    httpOptions: { retryOptions: { attempts: 1 } },
  });
  const candidates = [params.modelId, ...FALLBACK_ORDER.filter((m) => m !== params.modelId)].slice(0, 3);
  let lastError: unknown;

  for (let i = 0; i < candidates.length; i += 1) {
    const candidateModel = candidates[i];
    try {
      const result = await callGeminiModel({ ...params, ai, modelId: candidateModel });
      return { result, modelUsed: candidateModel };
    } catch (err) {
      lastError = err;
      if (!isTransientOverloadError(err)) {
        throw formatGeminiError(err);
      }
      if (i < candidates.length - 1) {
        await new Promise((resolve) => setTimeout(resolve, 1500));
      }
    }
  }

  throw formatGeminiError(lastError);
}

export async function generateYouTubeKit(params: {
  topic: string;
  attachedContext?: string;
  mediaType: MediaType;
  writingStyle: WritingStyle;
  seoBoost: boolean;
  settings: AppSettings;
  refineInstruction?: string;
  previousResult?: YouTubeKitResult;
}): Promise<{
  result: YouTubeKitResult;
  providerUsed: 'gemini';
  modelUsed: ModelOptionId;
}> {
  const { apiKey } = resolveActiveKey();
  const { result, modelUsed } = await generateWithGemini({
    apiKey,
    modelId: params.settings.selectedModel,
    ...params,
  });
  return { result, providerUsed: 'gemini', modelUsed };
}
