import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { Coins, Crown, LogIn, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AuthLink } from "@/components/auth/auth-link";
import { SignOutButton } from "@/components/native/sign-out-button";
import { authOptions } from "@/lib/auth-provider";
import { getUserPlan } from "@/lib/entitlements";
import { getPhotoCreditBalance } from "@/lib/ai/photo-credit-ledger";

export const dynamic = "force-dynamic";

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });

/**
 * Account screen for the mobile app. It shows the plan and credits the user already
 * has; purchases are never offered here (store billing rules).
 */
export default async function NativeAppAccountPage() {
    const session = await getServerSession(authOptions);
    const user = session?.user;

    if (!user?.id) {
        return (
            <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-6 py-16 text-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <UserRound className="size-7" />
                </div>
                <h1 className="text-xl font-semibold">Sign in to FileGo</h1>
                <p className="text-sm text-muted-foreground">
                    A free account raises your file limits and keeps your AI tool history in sync with the website.
                </p>
                <div className="flex w-full flex-col gap-2">
                    <Button asChild className="h-11 rounded-xl">
                        <Link href="/login?callbackUrl=/app/account">
                            <LogIn className="size-4" />
                            Sign in
                        </Link>
                    </Button>
                    <Button asChild variant="outline" className="h-11 rounded-xl">
                        <AuthLink href="/register">Create free account</AuthLink>
                    </Button>
                </div>
            </div>
        );
    }

    const [plan, credits] = await Promise.all([getUserPlan(user.id), getPhotoCreditBalance(user.id)]);

    return (
        <div className="mx-auto flex max-w-md flex-col gap-4 px-4 py-6">
            <div className="rounded-2xl border border-border/60 bg-card p-4">
                <p className="font-semibold">{user.name ?? "FileGo user"}</p>
                {user.email && <p className="text-sm text-muted-foreground">{user.email}</p>}
            </div>

            <div className="rounded-2xl border border-border/60 bg-card p-4">
                <div className="flex items-center gap-2">
                    <Crown className="size-4 text-primary" />
                    <p className="font-semibold">{plan.tier === "pro" ? "FileGo Pro" : "Free plan"}</p>
                </div>
                {plan.tier === "pro" && (
                    <p className="mt-1 text-sm text-muted-foreground">
                        {plan.isLifetime
                            ? "Lifetime access"
                            : plan.expiresAt
                              ? `Active until ${dateFormat.format(plan.expiresAt)}`
                              : "Active"}
                    </p>
                )}
            </div>

            <div className="rounded-2xl border border-border/60 bg-card p-4">
                <div className="flex items-center gap-2">
                    <Coins className="size-4 text-primary" />
                    <p className="font-semibold">
                        {credits.total} photo {credits.total === 1 ? "credit" : "credits"}
                    </p>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">Used by the AI Photo Editor.</p>
            </div>

            <SignOutButton />

            {/* Google Play requires a way to delete the account from inside the app. The app opens this link in the browser. */}
            <p className="text-center text-xs text-muted-foreground">
                <Link href="/dashboard/settings" className="underline">
                    Account settings and account deletion
                </Link>
            </p>
        </div>
    );
}
