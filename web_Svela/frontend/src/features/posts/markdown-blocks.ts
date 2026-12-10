export type ArticleBlock =
  | { kind: 'h2'; text: string }
  | { kind: 'h3'; text: string }
  | { kind: 'quote'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'image'; alt: string; url: string }
  | { kind: 'paragraph'; text: string };

const IMAGE_REGEX = /^!\[([^\]]*)\]\(([^)]+)\)$/;

function parseLine(trimmed: string): ArticleBlock {
  if (trimmed.startsWith('## ')) {
    return { kind: 'h2', text: trimmed.slice(3) };
  }
  if (trimmed.startsWith('### ')) {
    return { kind: 'h3', text: trimmed.slice(4) };
  }
  if (trimmed.startsWith('> ')) {
    return { kind: 'quote', text: trimmed.slice(2) };
  }
  const imgMatch = IMAGE_REGEX.exec(trimmed);
  if (imgMatch) {
    return { kind: 'image', alt: imgMatch[1] ?? '', url: imgMatch[2] ?? '' };
  }
  return { kind: 'paragraph', text: trimmed };
}

export function parseArticleBlocks(content: string): ArticleBlock[] {
  const blocks: ArticleBlock[] = [];
  let currentList: string[] = [];

  for (const rawLine of content.split('\n')) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      if (currentList.length > 0) {
        blocks.push({ kind: 'list', items: currentList });
        currentList = [];
      }
      continue;
    }
    if (trimmed.startsWith('- ')) {
      currentList.push(trimmed.slice(2));
      continue;
    }
    if (currentList.length > 0) {
      blocks.push({ kind: 'list', items: currentList });
      currentList = [];
    }
    blocks.push(parseLine(trimmed));
  }
  if (currentList.length > 0) {
    blocks.push({ kind: 'list', items: currentList });
  }
  return blocks;
}

export function estimateReadingMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
