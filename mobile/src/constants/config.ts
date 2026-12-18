/** The website the app's WebViews load. Set EXPO_PUBLIC_SITE_URL to test a preview deploy. */
export const SITE_URL = (process.env.EXPO_PUBLIC_SITE_URL ?? 'https://www.filego.in').replace(/\/$/, '');

export const SITE_HOSTS = new Set(['www.filego.in', 'filego.in', new URL(SITE_URL).host]);

/** Appended to the WebView user agent; the website's lib/native-app.ts looks for "FileGoApp". */
export const APP_UA_TOKEN = 'FileGoApp/1.0';
