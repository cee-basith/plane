/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { isValidElement, memo, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import { Link } from "react-router";
import remarkGfm from "remark-gfm";
import { ChevronRightOutline, CopyOutline } from "@makeplane/propel/icons";
import { cn } from "@plane/utils";
import {
  DOCUMENTATION_ASSET_BASE,
  DOCUMENTATION_DEFAULT_PAGE,
  slugifyDocumentationHeading,
} from "@/helpers/documentation.helper";
import type { TDocBlock, TDocCard } from "./parse-documentation";

type TProps = {
  blocks: TDocBlock[];
  basePath: string;
};

const CALLOUT_STYLES: Record<string, { box: string; title: string; label: string }> = {
  info: { box: "border-accent-strong bg-accent-subtle", title: "text-accent-primary", label: "Info" },
  note: { box: "border-accent-strong bg-accent-subtle", title: "text-accent-primary", label: "Note" },
  tip: { box: "border-success-strong bg-success-subtle", title: "text-success-primary", label: "Tip" },
  important: { box: "border-accent-strong bg-accent-subtle", title: "text-accent-primary", label: "Important" },
  warning: { box: "border-warning-strong bg-warning-subtle", title: "text-warning-primary", label: "Warning" },
  caution: { box: "border-danger-strong bg-danger-subtle", title: "text-danger-primary", label: "Caution" },
  danger: { box: "border-danger-strong bg-danger-subtle", title: "text-danger-primary", label: "Danger" },
};

const BADGE_STYLES: Record<string, string> = {
  info: "bg-accent-subtle text-accent-primary",
  tip: "bg-success-subtle text-success-primary",
  warning: "bg-warning-subtle text-warning-primary",
  danger: "bg-danger-subtle text-danger-primary",
};

const getNodeText = (node: ReactNode): string => {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(getNodeText).join("");
  if (isValidElement(node)) {
    const props = node.props as { href?: string; children?: ReactNode };
    if (typeof props.href === "string" && props.href.startsWith("badge:")) return "";
    return getNodeText(props.children);
  }
  return "";
};

const resolveAssetUrl = (src: string): { url: string; bordered: boolean } => {
  const [path, fragment] = src.split("#");
  const url = path.startsWith("/images/") ? `${DOCUMENTATION_ASSET_BASE}${path}` : path;
  return { url, bordered: fragment === "border" };
};

function CodeBlock({ children }: { children: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const codeElement = isValidElement(children)
    ? (children as ReactElement<{ className?: string; children?: ReactNode }>)
    : null;
  const language = /language-([\w-]+)/.exec(codeElement?.props.className ?? "")?.[1];
  const text = getNodeText(codeElement?.props.children ?? children).replace(/\n$/, "");

  const handleCopy = () => {
    void navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div className="group relative my-5 overflow-hidden rounded-xl border border-subtle bg-layer-1">
      <div className="flex items-center justify-between border-b border-subtle px-4 py-1.5 text-caption-sm-medium text-tertiary">
        <span>{language ?? "text"}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1 rounded px-1.5 py-0.5 text-caption-sm-medium hover:bg-layer-transparent-hover hover:text-primary"
        >
          <CopyOutline className="size-3.5" />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-6 text-primary">
        <code>{text}</code>
      </pre>
    </div>
  );
}

function DocBadge({ type, children }: { type: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        "mx-1 inline-block rounded-full px-2 py-0.5 align-middle text-[11px] leading-4 font-medium whitespace-nowrap",
        BADGE_STYLES[type] ?? BADGE_STYLES.info
      )}
    >
      {children}
    </span>
  );
}

function DocHeading({ level, children }: { level: 2 | 3 | 4 | 5 | 6; children: ReactNode }) {
  const id = slugifyDocumentationHeading(getNodeText(children));
  const Tag = `h${level}` as const;
  const sizes: Record<number, string> = {
    2: "mt-12 mb-4 text-[24px] leading-8 font-semibold text-primary",
    3: "mt-9 mb-3 text-[19px] leading-7 font-semibold text-primary",
    4: "mt-7 mb-2 text-[16px] leading-6 font-semibold text-primary",
    5: "mt-6 mb-2 text-[15px] leading-6 font-semibold text-primary",
    6: "mt-5 mb-2 text-[14px] leading-6 font-semibold text-secondary",
  };
  return (
    <Tag id={id} className={cn("group/heading scroll-mt-6", sizes[level])}>
      {children}
      {id && (
        <a
          href={`#${id}`}
          aria-label="Link to section"
          className="ml-2 text-tertiary no-underline opacity-0 group-hover/heading:opacity-100"
        >
          #
        </a>
      )}
    </Tag>
  );
}

export const DocumentationMarkdown = memo(function DocumentationMarkdown({ blocks, basePath }: TProps) {
  const resolveHref = (href: string): string => {
    const [path, hash] = href.split("#");
    const cleanPath = path.replace(/\.md$/, "").replace(/\/$/, "");
    const target = cleanPath === "" ? "" : cleanPath.replace(/^\//, "");
    const pagePath = target === "" && path === "/" ? DOCUMENTATION_DEFAULT_PAGE : target;
    return `${basePath}/${pagePath}${hash ? `#${hash}` : ""}`;
  };

  const components: Components = {
    h1: ({ children }) => <DocHeading level={2}>{children}</DocHeading>,
    h2: ({ children }) => <DocHeading level={2}>{children}</DocHeading>,
    h3: ({ children }) => <DocHeading level={3}>{children}</DocHeading>,
    h4: ({ children }) => <DocHeading level={4}>{children}</DocHeading>,
    h5: ({ children }) => <DocHeading level={5}>{children}</DocHeading>,
    h6: ({ children }) => <DocHeading level={6}>{children}</DocHeading>,
    p: ({ children }) => <p className="my-4 text-[15px] leading-7 text-secondary first:mt-0 last:mb-0">{children}</p>,
    strong: ({ children }) => <strong className="font-semibold text-primary">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    hr: () => <hr className="my-8 border-subtle" />,
    ul: ({ children }) => (
      <ul className="my-4 list-disc space-y-2 pl-6 text-[15px] leading-7 text-secondary">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="my-4 list-decimal space-y-3 pl-6 text-[15px] leading-7 text-secondary marker:font-medium marker:text-primary">
        {children}
      </ol>
    ),
    li: ({ children }) => <li className="pl-1 [&>ol]:mt-2 [&>p]:my-2 [&>ul]:mt-2">{children}</li>,
    blockquote: ({ children }) => (
      <blockquote className="my-5 border-l-2 border-strong pl-4 text-secondary italic">{children}</blockquote>
    ),
    table: ({ children }) => (
      <div className="my-5 overflow-x-auto rounded-xl border border-subtle">
        <table className="w-full border-collapse text-left text-[14px]">{children}</table>
      </div>
    ),
    thead: ({ children }) => <thead className="bg-layer-1 text-primary">{children}</thead>,
    th: ({ children }) => <th className="border-b border-subtle px-4 py-2.5 font-semibold">{children}</th>,
    td: ({ children }) => (
      <td className="border-b border-subtle px-4 py-2.5 align-top text-secondary last:border-b-0">{children}</td>
    ),
    pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
    code: ({ className, children }) => (
      <code
        className={cn(
          className,
          !className && "rounded-md border border-subtle bg-layer-1 px-1.5 py-0.5 text-[13px] text-primary"
        )}
      >
        {children}
      </code>
    ),
    img: ({ src, alt }) => {
      if (!src) return null;
      const { url, bordered } = resolveAssetUrl(src);
      if (url.endsWith(".mp4")) {
        return (
          <video
            src={url}
            title={alt}
            autoPlay
            loop
            muted
            playsInline
            className="my-5 w-full rounded-xl border border-subtle"
          />
        );
      }
      return (
        <img
          src={url}
          alt={alt ?? ""}
          loading="lazy"
          className={cn("my-5 h-auto max-w-full rounded-xl", bordered && "border border-subtle")}
        />
      );
    },
    a: ({ href = "", children }) => {
      if (href.startsWith("badge:")) return <DocBadge type={href.slice(6)}>{children}</DocBadge>;
      const className =
        "font-medium text-accent-primary underline decoration-accent-primary/30 underline-offset-2 hover:decoration-accent-primary";
      if (href.startsWith("#")) {
        return (
          <a href={href} className={className}>
            {children}
          </a>
        );
      }
      if (href.startsWith("/")) {
        return (
          <Link to={resolveHref(href)} className={className}>
            {children}
          </Link>
        );
      }
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
          {children}
        </a>
      );
    },
  };

  const renderCard = (card: TDocCard) => {
    const content = (
      <>
        <div className="mb-2 flex size-8 items-center justify-center rounded-lg bg-accent-subtle text-body-xs-semibold text-accent-primary uppercase">
          {card.title.charAt(0)}
        </div>
        <div className="flex items-center gap-1 text-[15px] font-semibold text-primary">
          {card.title}
          {card.href && <ChevronRightOutline className="size-3.5 text-tertiary" />}
        </div>
        {card.text && <p className="mt-1 text-[14px] leading-6 text-secondary">{card.text}</p>}
      </>
    );
    const className =
      "block rounded-xl border border-subtle bg-surface-1 p-4 transition-colors hover:border-accent-strong hover:bg-layer-transparent-hover";
    if (!card.href) {
      return (
        <div key={card.title} className={className}>
          {content}
        </div>
      );
    }
    return card.href.startsWith("/") ? (
      <Link key={card.title} to={resolveHref(card.href)} className={className}>
        {content}
      </Link>
    ) : (
      <a key={card.title} href={card.href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  };

  const renderBlock = (block: TDocBlock, key: number): ReactNode => {
    switch (block.type) {
      case "markdown":
        return (
          <ReactMarkdown key={key} remarkPlugins={[remarkGfm]} components={components} urlTransform={(url) => url}>
            {block.text}
          </ReactMarkdown>
        );
      case "callout": {
        const style = CALLOUT_STYLES[block.kind] ?? CALLOUT_STYLES.info;
        return (
          <div key={key} className={cn("my-5 rounded-xl border px-4 py-3", style.box)}>
            <div className={cn("mb-1 text-[14px] font-semibold", style.title)}>{block.title || style.label}</div>
            <div className="text-[14px] [&_li]:text-[14px] [&_p]:text-[14px]">
              {block.children.map((child, index) => renderBlock(child, index))}
            </div>
          </div>
        );
      }
      case "details":
        return (
          <details key={key} className="group my-3 rounded-xl border border-subtle bg-surface-1 px-4 py-3">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-[15px] font-medium text-primary">
              <ChevronRightOutline className="size-4 text-tertiary transition-transform group-open:rotate-90" />
              {block.title}
            </summary>
            <div className="mt-3 pl-6">{block.children.map((child, index) => renderBlock(child, index))}</div>
          </details>
        );
      case "tabs":
        return <DocTabs key={key} tabs={block.tabs} renderBlock={renderBlock} />;
      case "cards":
        return (
          <div
            key={key}
            className={cn(
              "my-5 grid grid-cols-1 gap-3",
              block.cols === 3 && "md:grid-cols-3",
              block.cols === 2 && "md:grid-cols-2",
              block.cols >= 4 && "md:grid-cols-4"
            )}
          >
            {block.cards.map(renderCard)}
          </div>
        );
      case "clip": {
        const { url } = resolveAssetUrl(block.src);
        return (
          <video
            key={key}
            src={url}
            poster={block.poster ? resolveAssetUrl(block.poster).url : undefined}
            title={block.alt}
            aria-label={block.alt}
            autoPlay
            loop
            muted
            playsInline
            controls
            className="my-5 w-full rounded-xl border border-subtle"
          />
        );
      }
      default:
        return null;
    }
  };

  return <>{blocks.map((block, index) => renderBlock(block, index))}</>;
});

function DocTabs({
  tabs,
  renderBlock,
}: {
  tabs: { title: string; children: TDocBlock[] }[];
  renderBlock: (block: TDocBlock, key: number) => ReactNode;
}) {
  const [active, setActive] = useState(0);
  const current = tabs[active] ?? tabs[0];
  if (!current) return null;
  return (
    <div className="my-5 rounded-xl border border-subtle">
      <div className="flex gap-1 overflow-x-auto border-b border-subtle px-2 pt-2">
        {tabs.map((tab, index) => (
          <button
            key={tab.title}
            type="button"
            onClick={() => setActive(index)}
            className={cn(
              "-mb-px shrink-0 rounded-t-md border-b-2 px-3 py-2 text-[14px] font-medium",
              index === active
                ? "border-accent-strong text-accent-primary"
                : "border-transparent text-secondary hover:text-primary"
            )}
          >
            {tab.title}
          </button>
        ))}
      </div>
      <div className="p-4">{current.children.map((child, index) => renderBlock(child, index))}</div>
    </div>
  );
}
