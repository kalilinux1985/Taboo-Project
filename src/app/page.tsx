import { Suspense } from "react";
import Link from "next/link";

import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="font-heading text-2xl">
            Taboo Desires
          </CardTitle>
        </CardHeader>
        <Suspense fallback={<AuthCardFallback />}>
          <AuthCard />
        </Suspense>
      </Card>
    </div>
  );
}

function AuthCardFallback() {
  return (
    <>
      <CardContent>
        <CardDescription>Loading…</CardDescription>
      </CardContent>
    </>
  );
}

async function AuthCard() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const user = data?.claims;

  return (
    <>
      <CardContent className="-mt-4">
        <CardDescription>
          {user ? `Signed in as ${user.email}` : "You are not signed in"}
        </CardDescription>
      </CardContent>
      <CardContent className="flex gap-3">
        {user ? (
          <form action={logout}>
            <Button type="submit" variant="outline">
              Sign out
            </Button>
          </form>
        ) : (
          <>
            <Button asChild>
              <Link href="/login">Sign in</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/signup">Sign up</Link>
            </Button>
          </>
        )}
      </CardContent>
    </>
  );
}
