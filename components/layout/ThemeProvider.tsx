"use client";

import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  applyVariantToElement,
  VARIANT_STORAGE_KEY,
} from "@/lib/theme/apply-variant";
import {
  DEFAULT_VARIANT,
  getVariant,
  isVariantId,
  type VariantId,
  type ThemeVariant,
} from "@/lib/theme/variants";

type ThemeContextValue = {
  variant: ThemeVariant;
  setVariantId: (id: VariantId) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useThemeVariant() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useThemeVariant must be used within ThemeProvider");
  }
  return ctx;
}

function readInitialVariant(fallback: VariantId): VariantId {
  if (typeof window === "undefined") return fallback;
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("variant");
    if (isVariantId(fromUrl)) return fromUrl;
    const stored = localStorage.getItem(VARIANT_STORAGE_KEY);
    if (isVariantId(stored)) return stored;
  } catch {
    // ignore
  }
  return fallback;
}

type Props = {
  children: React.ReactNode;
  initialVariantId?: string;
};

function SearchParamsSync({
  onVariantFromUrl,
}: {
  onVariantFromUrl: (id: VariantId) => void;
}) {
  const searchParams = useSearchParams();
  const paramId = searchParams.get("variant");

  useEffect(() => {
    if (isVariantId(paramId)) {
      onVariantFromUrl(paramId);
    }
  }, [paramId, onVariantFromUrl]);

  return null;
}

export function ThemeProvider({ children, initialVariantId }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const resolvedFallback = isVariantId(initialVariantId)
    ? initialVariantId
    : DEFAULT_VARIANT;

  const [variantId, setVariantIdState] = useState<VariantId>(() =>
    readInitialVariant(resolvedFallback),
  );

  useEffect(() => {
    applyVariantToElement(document.documentElement, variantId);
    try {
      localStorage.setItem(VARIANT_STORAGE_KEY, variantId);
    } catch {
      // ignore
    }
  }, [variantId]);

  const setVariantId = useCallback(
    (id: VariantId) => {
      setVariantIdState(id);
      const params = new URLSearchParams(
        typeof window !== "undefined" ? window.location.search : "",
      );
      params.set("variant", id);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router],
  );

  const onVariantFromUrl = useCallback((id: VariantId) => {
    setVariantIdState(id);
  }, []);

  const value = useMemo(
    () => ({
      variant: getVariant(variantId),
      setVariantId,
    }),
    [variantId, setVariantId],
  );

  return (
    <ThemeContext.Provider value={value}>
      <Suspense fallback={null}>
        <SearchParamsSync onVariantFromUrl={onVariantFromUrl} />
      </Suspense>
      {children}
    </ThemeContext.Provider>
  );
}
