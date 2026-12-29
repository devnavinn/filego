const AUTH_PATHS = ["/login", "/register", "/verify-email", "/forgot-password", "/reset-password", "/admin/login"];

/** Sign-in and sign-up pages: never somewhere to send a user back to. */
export function isAuthPath(pathname: string) {
    return AUTH_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

/**
 * The page to return to after sign-in, as a path on this site, or null if there is none.
 * Other sites are rejected so a crafted login link can't redirect users away. Browser only.
 */
export function getSafeCallbackUrl(value: string | null | undefined): string | null {
    if (!value) return null;

    try {
        const url = new URL(value, window.location.origin);
        if (url.origin !== window.location.origin) return null;
        // "//host" would be read as another site when navigated to.
        if (url.pathname.startsWith("//") || isAuthPath(url.pathname)) return null;
        return `${url.pathname}${url.search}${url.hash}`;
    } catch {
        return null;
    }
}

/** Adds the return page to a sign-in or sign-up link. Home is the default, so it is left out. */
export function withCallbackUrl(href: string, callbackUrl: string | null | undefined) {
    if (!callbackUrl || callbackUrl === "/") return href;
    return `${href}${href.includes("?") ? "&" : "?"}callbackUrl=${encodeURIComponent(callbackUrl)}`;
}
