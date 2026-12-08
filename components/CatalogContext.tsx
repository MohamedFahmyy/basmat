"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CATEGORIES } from "@/data/products";

const VALID_CATEGORY_SLUGS = new Set(CATEGORIES.map((c) => c.slug));

type CatalogContextValue = {
  activeCategory: string;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectCategory: (slug: string, options?: { scroll?: boolean }) => void;
  submitSearch: (query: string) => void;
  resetFilters: () => void;
  hasAsset: (assetPath: string) => boolean;
};

const CatalogContext = createContext<CatalogContextValue | null>(null);

function parseCategoryHash(hash: string): string | null {
  const match = hash.match(/^#cat=([a-z0-9-]+)$/i);
  if (!match) return null;
  const slug = match[1].toLowerCase();
  if (slug === "all") return "all";
  return VALID_CATEGORY_SLUGS.has(slug) ? slug : null;
}

function scrollToCatalogHeading() {
  const target =
    document.getElementById("catalog-heading") ??
    document.getElementById("catalog");
  if (!target) return;

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  target.scrollIntoView({
    behavior: prefersReduced ? "auto" : "smooth",
    block: "start",
  });
}

type CatalogProviderProps = {
  availableAssets: string[];
  children: ReactNode;
};

export function CatalogProvider({
  availableAssets,
  children,
}: CatalogProviderProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const assetSet = useMemo(() => new Set(availableAssets), [availableAssets]);

  const hasAsset = useCallback(
    (assetPath: string) => assetSet.has(assetPath),
    [assetSet],
  );

  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseCategoryHash(window.location.hash);
      if (parsed) {
        setActiveCategory(parsed);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const selectCategory = useCallback(
    (slug: string, options?: { scroll?: boolean }) => {
      const next =
        slug === "all" || !VALID_CATEGORY_SLUGS.has(slug) ? "all" : slug;
      setActiveCategory(next);

      if (typeof window !== "undefined") {
        const nextHash = next === "all" ? "" : `#cat=${next}`;
        const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`;
        window.history.replaceState(null, "", nextUrl);
      }

      if (options?.scroll) {
        requestAnimationFrame(() => {
          scrollToCatalogHeading();
        });
      }
    },
    [],
  );

  const submitSearch = useCallback((query: string) => {
    setSearchQuery(query);
    requestAnimationFrame(() => {
      scrollToCatalogHeading();
    });
  }, []);

  const resetFilters = useCallback(() => {
    setActiveCategory("all");
    setSearchQuery("");
    if (typeof window !== "undefined") {
      const nextUrl = `${window.location.pathname}${window.location.search}`;
      window.history.replaceState(null, "", nextUrl);
    }
  }, []);

  const value = useMemo<CatalogContextValue>(
    () => ({
      activeCategory,
      searchQuery,
      setSearchQuery,
      selectCategory,
      submitSearch,
      resetFilters,
      hasAsset,
    }),
    [
      activeCategory,
      searchQuery,
      selectCategory,
      submitSearch,
      resetFilters,
      hasAsset,
    ],
  );

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) {
    throw new Error("useCatalog must be used within a CatalogProvider");
  }
  return ctx;
}
