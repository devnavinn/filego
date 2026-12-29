"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, type ComponentProps } from "react";

import { isAuthPath, withCallbackUrl } from "@/lib/callback-url";

type AuthLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
    href: "/login" | "/register" | "/forgot-password";
};

function ReturningLink({ href, ...props }: AuthLinkProps) {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // Between auth pages, keep the page the user originally came from.
    const query = searchParams.toString();
    const callbackUrl = isAuthPath(pathname)
        ? searchParams.get("callbackUrl")
        : `${pathname}${query ? `?${query}` : ""}`;

    return <Link {...props} rel="nofollow" href={withCallbackUrl(href, callbackUrl)} />;
}

/** Link to sign in or sign up that brings the user back to the current page afterwards. */
export function AuthLink(props: AuthLinkProps) {
    // useSearchParams needs a boundary so static pages can still be prerendered.
    return (
        <Suspense fallback={<Link {...props} />}>
            <ReturningLink {...props} />
        </Suspense>
    );
}
