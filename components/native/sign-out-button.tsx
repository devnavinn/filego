"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";

export function SignOutButton() {
    return (
        <Button variant="outline" className="h-11 rounded-xl" onClick={() => signOut({ callbackUrl: "/app/account" })}>
            <LogOut className="size-4" />
            Sign out
        </Button>
    );
}
