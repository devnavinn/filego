"use client";

import { useIsNativeApp } from "@/lib/native-app";

/** Renders children on the website only; the store app has its own navigation. */
export function HideInNativeApp({ children }: { children: React.ReactNode }) {
    return useIsNativeApp() ? null : <>{children}</>;
}
