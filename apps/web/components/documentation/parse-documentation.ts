/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { slugifyDocumentationHeading } from "@/helpers/documentation.helper";

export type TDocCard = { title: string; icon?: string; href?: string; text: string };

export type TDocBlock =
  | { type: "markdown"; text: string }
  | { type: "callout"; kind: string; title: string; children: TDocBlock[] }
  | { type: "details"; title: string; children: TDocBlock[] }
  | { type: "tabs"; tabs: { title: string; children: TDocBlock[] }[] }
  | { type: "cards"; cols: number; cards: TDocCard[] }
  | { type: "clip"; src: string; poster?: string; alt?: string };

export type TDocHeading = { id: string; text: string; level: number };

export type TParsedDocument = {
  title: string;
  description: string;
  blocks: TDocBlock[];
  headings: TDocHeading[];
};

const FENCE_REGEX = /^\s*(```|~~~)/;
const CALLOUT_OPEN_REGEX = /^(\s*):::\s*([A-Za-z]+)\s*(.*)$/;
const CALLOUT_CLOSE_REGEX = /^\s*:::\s*$/;
const TAB_SEPARATOR_REGEX = /^==\s+(.*?)(?:\s*\{#[^}]+\})?\s*$/;
const ALERT_REGEX = /^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i;
const BADGE_REGEX = /<Badge\s+([^>]*?)\/>/g;

const parseAttributes = (source: string): Record<string, string> => {
  const attributes: Record<string, string> = {};
  for (const match of source.matchAll(/:?([\w-]+)=(?:"([^"]*)"|'([^']*)')/g)) {
    attributes[match[1]] = match[2] ?? match[3] ?? "";
  }
  return attributes;
};

const cleanInline = (line: string): string =>
  line
    .replace(BADGE_REGEX, (_, attrs: string) => {
      const { type = "info", text = "" } = parseAttributes(attrs);
      return `[${text}](badge:${type})`;
    })
    .replace(/<\/?span[^>]*>/g, "")
    .replace(/<br\s*\/?>/g, " ")
    .replace(/https:\/\/docs\.plane\.so(\/[^\s)"]*)/g, "$1");

const parseFrontmatter = (source: string): { data: Record<string, string>; body: string } => {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { data: {}, body: source };
  const data: Record<string, string> = {};
  match[1].split("\n").forEach((line) => {
    const entry = line.match(/^(title|description):\s*(.*)$/);
    if (entry) data[entry[1]] = entry[2].replace(/^["']|["']$/g, "").trim();
  });
  return { data, body: source.slice(match[0].length) };
};

type TContext = { lines: string[]; index: number };

const dedent = (line: string, indent: number): string => {
  let removed = 0;
  while (removed < indent && removed < line.length && (line[removed] === " " || line[removed] === "\t")) removed++;
  return line.slice(removed);
};

const collectUntil = (ctx: TContext, closing: RegExp): string => {
  const collected: string[] = [];
  while (ctx.index < ctx.lines.length) {
    const line = ctx.lines[ctx.index++];
    collected.push(line);
    if (closing.test(line)) break;
  }
  return collected.join("\n");
};

const parseCards = (source: string): TDocCard[] => {
  const cards: TDocCard[] = [];
  for (const match of source.matchAll(/<Card\s+([^>]*)>([\s\S]*?)<\/Card>/g)) {
    const attrs = parseAttributes(match[1]);
    cards.push({
      title: attrs.title ?? "",
      icon: attrs.icon,
      href: attrs.href,
      text: cleanInline(match[2].trim().replace(/\s*\n\s*/g, " ")),
    });
  }
  return cards;
};

const parseBlocks = (ctx: TContext, indent: number, tabMode: boolean): TDocBlock[] => {
  const blocks: TDocBlock[] = [];
  let buffer: string[] = [];
  let inFence = false;
  let inComment = false;

  const flush = () => {
    const text = buffer.join("\n");
    if (text.trim()) blocks.push({ type: "markdown", text });
    buffer = [];
  };

  while (ctx.index < ctx.lines.length) {
    const raw = ctx.lines[ctx.index];
    const line = dedent(raw, indent);

    if (inFence) {
      buffer.push(line);
      if (FENCE_REGEX.test(line)) inFence = false;
      ctx.index++;
      continue;
    }

    if (inComment) {
      if (line.includes("-->")) inComment = false;
      ctx.index++;
      continue;
    }

    if (FENCE_REGEX.test(line)) {
      inFence = true;
      buffer.push(line);
      ctx.index++;
      continue;
    }

    if (line.includes("<!--")) {
      const stripped = line.replace(/<!--[\s\S]*?-->/g, "");
      if (stripped.includes("<!--")) {
        inComment = true;
        ctx.index++;
        continue;
      }
      if (!stripped.trim() && line.trim()) {
        ctx.index++;
        continue;
      }
      buffer.push(cleanInline(stripped));
      ctx.index++;
      continue;
    }

    if (CALLOUT_CLOSE_REGEX.test(line)) {
      flush();
      ctx.index++;
      return blocks;
    }

    if (tabMode) {
      const tab = line.match(TAB_SEPARATOR_REGEX);
      if (tab) {
        flush();
        blocks.push({ type: "tabs", tabs: [{ title: tab[1], children: [] }] });
        ctx.index++;
        continue;
      }
    }

    const open = line.match(CALLOUT_OPEN_REGEX);
    if (open) {
      flush();
      const kind = open[2].toLowerCase();
      const title = open[3].replace(/^key:\S+$/, "").trim();
      ctx.index++;
      const openIndent = open[1].length;
      if (kind === "tabs") {
        const parts = parseBlocks(ctx, indent + openIndent, true);
        const tabs: { title: string; children: TDocBlock[] }[] = [];
        parts.forEach((part) => {
          if (part.type === "tabs") tabs.push(part.tabs[0]);
          else if (tabs.length > 0) tabs[tabs.length - 1].children.push(part);
        });
        blocks.push({ type: "tabs", tabs });
      } else {
        const children = parseBlocks(ctx, indent + openIndent, false);
        if (kind === "details") blocks.push({ type: "details", title, children });
        else blocks.push({ type: "callout", kind, title, children });
      }
      continue;
    }

    if (/^\s*<CardGroup/.test(line)) {
      flush();
      const colsMatch = line.match(/cols=["{]*(\d)/);
      const source = collectUntil(ctx, /<\/CardGroup>/);
      blocks.push({ type: "cards", cols: colsMatch ? Number(colsMatch[1]) : 2, cards: parseCards(source) });
      continue;
    }

    if (/^\s*<Card\s/.test(line)) {
      flush();
      const source = collectUntil(ctx, /<\/Card>/);
      blocks.push({ type: "cards", cols: 1, cards: parseCards(source) });
      continue;
    }

    if (/^\s*<Clip\b/.test(line)) {
      flush();
      const source = collectUntil(ctx, /\/>\s*$/);
      const attrs = parseAttributes(source);
      if (attrs.src) blocks.push({ type: "clip", src: attrs.src, poster: attrs.poster, alt: attrs.alt });
      continue;
    }

    const alert = line.match(ALERT_REGEX);
    if (alert) {
      flush();
      const body: string[] = [];
      ctx.index++;
      while (ctx.index < ctx.lines.length && /^\s*>/.test(dedent(ctx.lines[ctx.index], indent))) {
        body.push(dedent(ctx.lines[ctx.index], indent).replace(/^\s*>\s?/, ""));
        ctx.index++;
      }
      blocks.push({
        type: "callout",
        kind: alert[1].toLowerCase(),
        title: alert[2].trim(),
        children: [{ type: "markdown", text: body.map(cleanInline).join("\n") }],
      });
      continue;
    }

    buffer.push(cleanInline(line));
    ctx.index++;
  }

  flush();
  return blocks;
};

const extractHeadings = (source: string): TDocHeading[] => {
  const headings: TDocHeading[] = [];
  let inFence = false;
  source.split("\n").forEach((line) => {
    if (FENCE_REGEX.test(line)) inFence = !inFence;
    if (inFence) return;
    const match = line.match(/^(#{2,3})\s+(.+?)\s*$/);
    if (!match) return;
    const text = match[2]
      .replace(BADGE_REGEX, "")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/[*_`]/g, "")
      .trim();
    headings.push({ id: slugifyDocumentationHeading(text), text, level: match[1].length });
  });
  return headings;
};

export const parseDocumentation = (source: string): TParsedDocument => {
  const { data, body } = parseFrontmatter(source.replace(/\r\n/g, "\n"));
  let content = body.replace(/^\s+/, "");
  let title = data.title ?? "";
  const heading = content.match(/^#\s+(.+?)\s*\n/);
  if (heading) {
    title = heading[1].replace(BADGE_REGEX, "").replace(/[*`]/g, "").trim();
    content = content.slice(heading[0].length);
  }
  const ctx: TContext = { lines: content.split("\n"), index: 0 };
  const blocks: TDocBlock[] = [];
  // a stray closing marker stops parseBlocks early, so keep reading until the source is consumed
  while (ctx.index < ctx.lines.length) blocks.push(...parseBlocks(ctx, 0, false));
  return { title, description: data.description ?? "", blocks, headings: extractHeadings(content) };
};
