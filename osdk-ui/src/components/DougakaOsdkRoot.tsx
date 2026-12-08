import { useMemo, type ReactNode } from "react";
import { OsdkProvider } from "@osdk/react";
import { createDougakaOsdkBundle } from "../lib/dougaka-osdk-client";
import { DougakaApp } from "./DougakaApp";

export function OsdkThemeProvider({ children }: { children: ReactNode }) {
  return (
    <div data-osdk-theme="dark" className="osdk-theme-root">
      {children}
    </div>
  );
}

export function DougakaOsdkRoot() {
  const bundle = useMemo(() => createDougakaOsdkBundle(), []);
  return (
    <OsdkThemeProvider>
      <OsdkProvider client={bundle.client}>
        <DougakaApp />
      </OsdkProvider>
    </OsdkThemeProvider>
  );
}
