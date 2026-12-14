/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import useSWR from "swr";
import {
  ChevronDownOutline,
  ChevronRightOutline,
  CloseOutline,
  MenuOutline,
  PagesOutline,
  SearchOutline,
} from "@makeplane/propel/icons";
import { cn } from "@plane/utils";
import {
  DOCUMENTATION_ASSET_BASE,
  DOCUMENTATION_DEFAULT_PAGE,
  flattenDocumentationNav,
  getDocumentationBasePath,
} from "@/helpers/documentation.helper";
import type { TDocNavSection } from "@/helpers/documentation.helper";
import { DocumentationMarkdown } from "./documentation-markdown";
import { parseDocumentation } from "./parse-documentation";
import type { TParsedDocument } from "./parse-documentation";

const fetchNav = async (): Promise<TDocNavSection[]> => {
  const response = await fetch(`${DOCUMENTATION_ASSET_BASE}/nav.json`);
  if (!response.ok) throw new Error("Unable to load documentation navigation");
  return (await response.json()) as TDocNavSection[];
};

const fetchDocument = async (pagePath: string): Promise<TParsedDocument> => {
  const response = await fetch(`${DOCUMENTATION_ASSET_BASE}/content/${pagePath}.md`);
  const text = response.ok ? await response.text() : "";
  // the app falls back to its HTML shell for unknown files, which must not be parsed as a page
  if (!text || /^\s*<(!doctype|html)/i.test(text)) throw new Error("Documentation page not found");
  return parseDocumentation(text);
};

export function DocumentationRoot() {
  // router
  const params = useParams();
  const location = useLocation();
  // refs
  const scrollRef = useRef<HTMLDivElement>(null);
  // state
  const [query, setQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<Set<string>>(new Set());
  const [activeHeadingId, setActiveHeadingId] = useState("");
  // derived values
  const workspaceSlug = typeof params.workspaceSlug === "string" ? params.workspaceSlug : undefined;
  const splat = typeof params["*"] === "string" ? params["*"].replace(/^\/+|\/+$/g, "").replace(/\.md$/, "") : "";
  const pagePath = splat || DOCUMENTATION_DEFAULT_PAGE;
  const basePath = getDocumentationBasePath(workspaceSlug);
  // data
  const { data: nav } = useSWR("DOCUMENTATION_NAV", fetchNav, { revalidateOnFocus: false });
  const {
    data: document,
    error,
    isLoading,
  } = useSWR(`DOCUMENTATION_PAGE_${pagePath}`, () => fetchDocument(pagePath), { revalidateOnFocus: false });

  const flatPages = useMemo(() => (nav ? flattenDocumentationNav(nav) : []), [nav]);
  const currentIndex = flatPages.findIndex((page) => page.path === pagePath);
  const currentPage = currentIndex >= 0 ? flatPages[currentIndex] : undefined;
  const previousPage = currentIndex > 0 ? flatPages[currentIndex - 1] : undefined;
  const nextPage = currentIndex >= 0 ? flatPages[currentIndex + 1] : undefined;

  const searchResults = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return flatPages
      .filter((page) => `${page.title} ${page.description} ${page.path}`.toLowerCase().includes(term))
      .slice(0, 8);
  }, [flatPages, query]);

  // keep the group of the open page expanded
  useEffect(() => {
    if (!currentPage?.group) return;
    setOpenGroups((prev) => (prev.has(currentPage.group!) ? prev : new Set(prev).add(currentPage.group!)));
  }, [currentPage?.group]);

  // scroll to the anchor, or to the top when a new page opens
  useEffect(() => {
    if (!document) return;
    setIsMenuOpen(false);
    const hash = location.hash.replace(/^#/, "");
    const target = hash ? window.document.getElementById(decodeURIComponent(hash)) : null;
    if (target) target.scrollIntoView();
    else scrollRef.current?.scrollTo({ top: 0 });
    setActiveHeadingId(document.headings[0]?.id ?? "");
  }, [document, location.hash, pagePath]);

  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container || !document) return;
    const top = container.getBoundingClientRect().top;
    let current = document.headings[0]?.id ?? "";
    for (const heading of document.headings) {
      const element = window.document.getElementById(heading.id);
      if (element && element.getBoundingClientRect().top - top <= 120) current = heading.id;
    }
    setActiveHeadingId(current);
  }, [document]);

  const toggleGroup = (title: string) =>
    setOpenGroups((prev) => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });

  const renderNavLink = (path: string, title: string) => (
    <Link
      key={path}
      to={`${basePath}/${path}`}
      className={cn(
        "block rounded-lg px-3 py-1.5 text-[14px] leading-5 transition-colors",
        path === pagePath
          ? "bg-accent-subtle font-medium text-accent-primary"
          : "text-secondary hover:bg-layer-transparent-hover hover:text-primary"
      )}
    >
      {title}
    </Link>
  );

  return (
    <div className="flex h-full w-full flex-col bg-surface-1">
      <header className="relative flex h-14 shrink-0 items-center gap-3 border-b border-subtle px-4">
        <button
          type="button"
          aria-label="Toggle navigation"
          className="rounded-md p-1.5 text-secondary hover:bg-layer-transparent-hover lg:hidden"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? <CloseOutline className="size-5" /> : <MenuOutline className="size-5" />}
        </button>
        <div className="flex shrink-0 items-center gap-2 text-[15px] font-semibold text-primary">
          <PagesOutline className="size-5 text-accent-primary" />
          Plane Docs
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <SearchOutline className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-tertiary" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search documentation..."
            aria-label="Search documentation"
            className="h-9 w-full rounded-lg border border-subtle bg-layer-1 pr-3 pl-9 text-[14px] text-primary outline-none placeholder:text-tertiary focus:border-accent-strong"
          />
          {query.trim() && (
            <div className="shadow-lg absolute top-11 left-0 z-30 w-full overflow-hidden rounded-xl border border-subtle bg-surface-1">
              {searchResults.length === 0 ? (
                <div className="px-4 py-3 text-[14px] text-tertiary">No results found</div>
              ) : (
                searchResults.map((page) => (
                  <Link
                    key={page.path}
                    to={`${basePath}/${page.path}`}
                    onClick={() => setQuery("")}
                    className="block px-4 py-2.5 hover:bg-layer-transparent-hover"
                  >
                    <div className="text-[14px] font-medium text-primary">{page.title}</div>
                    <div className="text-[12px] text-tertiary">{page.section}</div>
                  </Link>
                ))
              )}
            </div>
          )}
        </div>
        {workspaceSlug && (
          <Link
            to={`/${workspaceSlug}`}
            className="hidden shrink-0 items-center gap-1 text-[14px] font-medium text-secondary hover:text-primary sm:flex"
          >
            Back to Plane
            <ChevronRightOutline className="size-3.5" />
          </Link>
        )}
      </header>

      <div className="relative flex min-h-0 flex-1">
        <aside
          className={cn(
            "z-20 w-72 shrink-0 overflow-y-auto border-r border-subtle bg-surface-1 px-3 pt-4 pb-10",
            isMenuOpen ? "shadow-lg absolute inset-y-0 left-0 block" : "hidden",
            "lg:static lg:block lg:shadow-none"
          )}
        >
          {nav?.map((section) => (
            <div key={section.title} className="mb-5">
              <div className="mb-1.5 px-3 text-[12px] font-semibold tracking-wide text-primary uppercase">
                {section.title}
              </div>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  if (item.page) return renderNavLink(item.page.path, item.page.title);
                  const isOpen = openGroups.has(item.group.title);
                  return (
                    <div key={item.group.title}>
                      <button
                        type="button"
                        onClick={() => toggleGroup(item.group.title)}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-[14px] font-medium text-primary hover:bg-layer-transparent-hover"
                      >
                        {item.group.title}
                        <ChevronDownOutline
                          className={cn("size-3.5 text-tertiary transition-transform", !isOpen && "-rotate-90")}
                        />
                      </button>
                      {isOpen && (
                        <div className="mt-0.5 ml-3 space-y-0.5 border-l border-subtle pl-2">
                          {item.group.pages.map((page) => renderNavLink(page.path, page.title))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </aside>

        <main ref={scrollRef} onScroll={handleScroll} className="min-w-0 flex-1 overflow-y-auto">
          <div className="mx-auto flex w-full max-w-[1120px] gap-12 px-6 py-10 lg:px-12">
            <article className="min-w-0 flex-1">
              {isLoading && !document && (
                <div className="animate-pulse space-y-4">
                  <div className="h-4 w-32 rounded bg-layer-1" />
                  <div className="h-9 w-2/3 rounded bg-layer-1" />
                  <div className="h-4 w-full rounded bg-layer-1" />
                  <div className="h-4 w-5/6 rounded bg-layer-1" />
                </div>
              )}
              {error && !document && (
                <div className="py-16 text-center">
                  <div className="text-[28px] font-semibold text-primary">Page not found</div>
                  <p className="mt-2 text-[15px] text-secondary">This documentation page does not exist.</p>
                  <Link
                    to={`${basePath}/${DOCUMENTATION_DEFAULT_PAGE}`}
                    className="mt-4 inline-block text-[14px] font-medium text-accent-primary hover:underline"
                  >
                    Go to the introduction
                  </Link>
                </div>
              )}
              {document && (
                <>
                  {currentPage && (
                    <div className="mb-3 text-[13px] font-semibold text-accent-primary">
                      {currentPage.section}
                      {currentPage.group ? ` / ${currentPage.group}` : ""}
                    </div>
                  )}
                  <h1 className="text-[34px] leading-tight font-bold text-primary">
                    {document.title || currentPage?.title}
                  </h1>
                  {(document.description || currentPage?.description) && (
                    <p className="mt-3 text-[17px] leading-7 text-secondary">
                      {document.description || currentPage?.description}
                    </p>
                  )}
                  <hr className="my-8 border-subtle" />
                  <DocumentationMarkdown blocks={document.blocks} basePath={basePath} />
                  {(previousPage || nextPage) && (
                    <div className="mt-16 grid grid-cols-1 gap-3 border-t border-subtle pt-8 sm:grid-cols-2">
                      {previousPage ? (
                        <Link
                          to={`${basePath}/${previousPage.path}`}
                          className="rounded-xl border border-subtle p-4 hover:border-accent-strong"
                        >
                          <div className="text-[12px] text-tertiary">Previous</div>
                          <div className="text-[15px] font-medium text-primary">{previousPage.title}</div>
                        </Link>
                      ) : (
                        <span />
                      )}
                      {nextPage && (
                        <Link
                          to={`${basePath}/${nextPage.path}`}
                          className="rounded-xl border border-subtle p-4 text-right hover:border-accent-strong sm:col-start-2"
                        >
                          <div className="text-[12px] text-tertiary">Next</div>
                          <div className="text-[15px] font-medium text-primary">{nextPage.title}</div>
                        </Link>
                      )}
                    </div>
                  )}
                </>
              )}
            </article>

            {document && document.headings.length > 0 && (
              <aside className="hidden w-56 shrink-0 self-start xl:sticky xl:top-2 xl:block">
                <div className="mb-3 text-[13px] font-semibold text-primary">On this page</div>
                <ul className="space-y-1.5 border-l border-subtle">
                  {document.headings.map((heading, index) => (
                    <li key={`${heading.id}-${index}`}>
                      <a
                        href={`#${heading.id}`}
                        className={cn(
                          "-ml-px block border-l py-0.5 text-[13px] leading-5",
                          heading.level === 3 ? "pl-6" : "pl-3",
                          activeHeadingId === heading.id
                            ? "border-accent-strong font-medium text-accent-primary"
                            : "border-transparent text-secondary hover:text-primary"
                        )}
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
