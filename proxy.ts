import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

/** Sends a guest to sign in, then back to the page they asked for. */
function redirectToLogin(req: NextRequest) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", `${req.nextUrl.pathname}${req.nextUrl.search}`);
    return NextResponse.redirect(loginUrl);
}

export async function proxy(req: NextRequest) {
    const token = await getToken({
        req,
        secret: process.env.NEXTAUTH_SECRET,
    });

    const host = req.headers.get("host") || "";
    const pathname = req.nextUrl.pathname;
    const url = req.nextUrl.clone();

    const isAuthPath =
        pathname.startsWith("/login") ||
        pathname.startsWith("/api/auth") ||
        pathname.startsWith("/register") ||
        pathname.startsWith("/forgot-password");

    if (host === "admin.filego.in") {
        if (isAuthPath) {
            return NextResponse.next();
        }

        if (!token) {
            return redirectToLogin(req);
        }

        if (token.role !== "ADMIN") {
            return NextResponse.redirect(new URL("/dashboard", req.url));
        }

        if (!pathname.startsWith("/admin")) {
            url.pathname = pathname === "/" ? "/admin" : `/admin${pathname}`;
            return NextResponse.rewrite(url);
        }

        return NextResponse.next();
    }

    if (!token && pathname.startsWith("/dashboard")) {
        return redirectToLogin(req);
    }

    if (pathname.startsWith("/admin")) {
        if (!token) {
            return redirectToLogin(req);
        }

        if (token.role !== "ADMIN") {
            return NextResponse.redirect(new URL("/dashboard", req.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/",
        "/login",
        "/register",
        "/forgot-password",
        "/dashboard/:path*",
        "/admin/:path*",
        "/blog/:path*",
        "/((?!_next/static|_next/image|favicon.ico).*)",
    ],
};