import type { ReactNode } from "react";

import { MarketingFooter } from "@/modules/marketing/components/site/MarketingFooter";
import { MarketingNav } from "@/modules/marketing/components/site/MarketingNav";

/** Sign in and sign up share the public site's header and footer; each page brings its heading band and form. */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <MarketingNav onLanding={false} />
      <main className="flex-1 bg-hero-secondary">
        {children}
      </main>
      <MarketingFooter />
    </div>
  );
}
