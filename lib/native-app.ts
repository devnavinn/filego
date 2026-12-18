"use client";

import { useSyncExternalStore } from "react";

/**
 * The FileGo Android app loads tools in a WebView and appends this token to the
 * user agent. Inside the app we hide ads, prices and purchase links (store billing
 * rules) and Google sign-in (Google blocks OAuth inside WebViews).
 */
export const NATIVE_APP_UA_TOKEN = "FileGoApp";

export function isNativeApp() {
    return typeof navigator !== "undefined" && navigator.userAgent.includes(NATIVE_APP_UA_TOKEN);
}

const subscribe = () => () => {};

/** False during SSR and hydration, then the real value, so markup never mismatches. */
export function useIsNativeApp() {
    return useSyncExternalStore(subscribe, isNativeApp, () => false);
}
