"use client";

import { ThemeProvider } from "./ThemeProvider";
import { VariantSwitcher } from "./VariantSwitcher";

type Props = {
  children: React.ReactNode;
  initialVariantId?: string;
};

export function ThemeShell({ children, initialVariantId }: Props) {
  return (
    <ThemeProvider initialVariantId={initialVariantId}>
      <VariantSwitcher />
      {children}
    </ThemeProvider>
  );
}
