import type { IdeaThread } from '../types/idea';

export function formatKitShareText(thread: IdeaThread, includeAllTitles = false): string {
  const { result } = thread;
  const selected = result.titles[thread.selectedTitleIndex] ?? result.titles[0];
  const lines: string[] = [
    `🎬 YouTube Release Kit — ${selected?.title ?? thread.topic}`,
    '',
  ];

  if (includeAllTitles) {
    lines.push('All Title Options:');
    result.titles.forEach((t, i) => {
      lines.push(`${i + 1}. [${t.angle}] ${t.title}`);
    });
    lines.push('');
  }

  lines.push('Description:', result.description, '', 'Hashtags:', result.hashtags.join(' '));

  if (result.tags.length > 0) {
    lines.push('', 'Studio Tags:', result.tags.join(', '));
  }

  if (result.pinnedComment) {
    lines.push('', 'Pinned Comment Idea:', result.pinnedComment);
  }

  return lines.join('\n');
}

export function formatFullKitMarkdown(thread: IdeaThread): string {
  const { result } = thread;
  const selected = result.titles[thread.selectedTitleIndex] ?? result.titles[0];
  return [
    `# ${selected?.title ?? thread.topic}`,
    '',
    '## Title Options',
    ...result.titles.map((t, i) => `${i + 1}. [${t.angle}] ${t.title}`),
    '',
    '## YouTube Description',
    result.description,
    '',
    '## Hashtags',
    result.hashtags.join(' '),
    '',
    '## YouTube Studio Tags',
    result.tags.join(', '),
    ...(result.pinnedComment ? ['', '## Pinned Comment', result.pinnedComment] : []),
  ].join('\n');
}
