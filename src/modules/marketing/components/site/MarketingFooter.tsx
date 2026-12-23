import Link from "next/link";

import { FOOTER_COPY, LANDING_CTA } from "@/modules/marketing/constants";

import { BrandWordmark } from "./BrandWordmark";

/** The public site's footer (landing, sign in, sign up): the wordmark and tagline, the account links, the year. */
export function MarketingFooter() {
  return (
    <footer className="border-t border-footer-foreground/10 bg-footer text-footer-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
        <p className="flex items-center text-lg">
          <BrandWordmark />
          <span className="ml-3 font-body text-sm opacity-70">
            {FOOTER_COPY.tagline}
          </span>
        </p>
        <nav aria-label="Account" className="flex gap-6 text-sm sm:ml-auto">
          {[LANDING_CTA.signIn, LANDING_CTA.signUp].map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              className="opacity-80 transition-opacity hover:opacity-100 hover:underline"
            >
              {label}
            </Link>
          ))}
        </nav>
        <p className="text-sm opacity-70">
          © <CopyrightYear /> Cuewise
        </p>
      </div>
    </footer>
  );
}

/** `new Date()` would fail the static prerender (Cache Components); a cached scope may read it, so the year is baked in at build. */
async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}
