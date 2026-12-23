import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { authRouteHref, SIGNIN_ROUTE, SIGNUP_ROUTE } from "@/modules/auth/session/auth-session";
import type { AuthFormMode } from "@/modules/auth/types/auth.types";

import { AuthFormContainer } from "./AuthFormContainer";

type AuthCardProps = {
  mode: AuthFormMode;
  next?: string;
};

const COPY = {
  signin: {
    title: "Welcome back",
    description: "Sign in to pick up where you left off.",
    switchPrompt: "Don't have an account?",
    switchLabel: "Sign up",
    switchRoute: SIGNUP_ROUTE,
  },
  signup: {
    title: "Create your account",
    description: "Pick a role, answer out loud, and get feedback on every answer.",
    switchPrompt: "Already have an account?",
    switchLabel: "Sign in",
    switchRoute: SIGNIN_ROUTE,
  },
} as const;

/**
 * The page heading sits in a navy band that continues the header, and the form card hangs off the band's lower edge
 * (the landing hero's screenshot does the same), so the form is anchored to the page instead of floating in it.
 */
export function AuthCard({ mode, next }: AuthCardProps) {
  const copy = COPY[mode];

  return (
    <div className="w-full">
      <div className="dark bg-background px-5 pt-12 pb-36 text-center text-foreground md:pt-16 md:pb-40">
        <h1 className="font-display text-4xl tracking-[-0.03em] text-balance md:text-5xl">{copy.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-pretty text-muted-foreground">{copy.description}</p>
      </div>
      <div className="-mt-24 flex justify-center px-5 pb-20 md:pb-28">
        <Card className="w-full max-w-md shadow-[0_24px_48px_-24px_rgb(11_16_32/0.35)] [--card-spacing:--spacing(8)] max-sm:[--card-spacing:--spacing(6)]">
          <CardContent>
            <AuthFormContainer mode={mode} next={next} />
          </CardContent>
          <CardFooter className="justify-center gap-1 text-sm text-muted-foreground">
            {copy.switchPrompt}
            <Button asChild variant="link" className="px-1">
              <Link href={authRouteHref(copy.switchRoute, next)}>{copy.switchLabel}</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
