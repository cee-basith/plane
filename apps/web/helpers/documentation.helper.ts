/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

export type TDocNavPage = {
  title: string;
  path: string;
  description: string;
};

export type TDocNavGroup = {
  title: string;
  pages: TDocNavPage[];
};

export type TDocNavItem = { page: TDocNavPage; group?: undefined } | { group: TDocNavGroup; page?: undefined };

export type TDocNavSection = {
  title: string;
  items: TDocNavItem[];
};

export type TDocFlatPage = TDocNavPage & { section: string; group?: string };

export const DOCUMENTATION_DEFAULT_PAGE = "introduction/home";
export const DOCUMENTATION_ASSET_BASE = "/docs";

export const getDocumentationBasePath = (workspaceSlug?: string | null): string =>
  workspaceSlug ? `/${workspaceSlug}/documentation` : "/documentation";

export const getDocumentationPath = (workspaceSlug?: string | null, pagePath?: string): string => {
  const base = getDocumentationBasePath(workspaceSlug);
  return pagePath ? `${base}/${pagePath}` : base;
};

/** Standalone docs route (no workspace sidebar / top nav). Use for header links and new tabs. */
export const getStandaloneDocumentationPath = (pagePath?: string): string =>
  pagePath ? `/documentation/${pagePath}` : "/documentation";

export const openStandaloneDocumentation = (pagePath?: string): void => {
  const url = `${window.location.origin}${getStandaloneDocumentationPath(pagePath)}`;
  window.open(url, "_blank", "noopener,noreferrer");
};

export const flattenDocumentationNav = (nav: TDocNavSection[]): TDocFlatPage[] => {
  const pages: TDocFlatPage[] = [];
  nav.forEach((section) => {
    section.items.forEach((item) => {
      if (item.page) pages.push({ ...item.page, section: section.title });
      else item.group.pages.forEach((page) => pages.push({ ...page, section: section.title, group: item.group.title }));
    });
  });
  return pages;
};

export const slugifyDocumentationHeading = (text: string): string =>
  text
    .trim()
    .toLowerCase()
    .replace(/[\s]+/g, "-")
    .replace(/[^\p{L}\p{N}_-]+/gu, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
