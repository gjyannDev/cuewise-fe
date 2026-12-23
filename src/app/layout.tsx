import type { Metadata, Viewport } from "next";
import "./globals.css";
import { inter, poppins, roboto_slab } from "@/lib/font";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Cuewise",
  description: "AI mock interviews with feedback on every answer.",
};

// resizes-content: where supported (Android Chrome) the on-screen keyboard shrinks the layout, so full-height
// screens keep their bottom controls above it. iOS Safari ignores it and pans instead.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} ${roboto_slab.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          <TooltipProvider>{children}</TooltipProvider>
        </Providers>
      </body>
    </html>
  );
}
