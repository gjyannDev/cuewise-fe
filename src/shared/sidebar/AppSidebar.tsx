"use client";

import { LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

import { cn } from "@/lib/utils";
import { BrandMark } from "@/shared/ui/BrandMark";

import { SIDEBAR_BRAND_CLASS, SIDEBAR_DANGER_ITEM_CLASS } from "./sidebar.styles";
import { SidebarNavSection } from "./SidebarNavSection";
import { SidebarUserCard } from "./SidebarUserCard";
import type { SidebarConfig, SidebarUser } from "./types/sidebar.types";

type AppSidebarProps = {
  config: SidebarConfig;
  user: SidebarUser;
  onSignOut: () => void;
  isSigningOut: boolean;
};

/**
 * Role-agnostic sidebar: renders whatever `config` lists, plus Sign out and the user card. It wears the public site's
 * navy header: `dark` flips every token inside it (text, hover, borders, muted), and `bg-background` under `dark` is the
 * header's exact navy. The scope sits on the content because `Sidebar` doesn't pass `className` to its mobile sheet.
 */
export function AppSidebar({ config, user, onSignOut, isSigningOut }: AppSidebarProps) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const closeMobile = () => setOpenMobile(false);
  const lastIndex = config.sections.length - 1;

  return (
    // The container's light border would draw a pale line along the navy edge.
    <Sidebar collapsible="icon" className="group-data-[side=left]:border-r-0">
      <div className="dark flex h-full min-h-0 flex-col bg-background text-sidebar-foreground">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                size="lg"
                tooltip={config.brand.name}
                className={cn(SIDEBAR_BRAND_CLASS, "group/brand")}
              >
                {/* The landing header's wordmark: the bars stay as the icon when the sidebar collapses to icons. */}
                <Link href={config.brand.href} onClick={closeMobile}>
                  <span className="flex aspect-square size-8 shrink-0 items-center justify-center">
                    <BrandMark />
                  </span>
                  <span className="font-display text-xl tracking-[-0.02em]">{config.brand.name}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <nav aria-label="Main" className="flex min-h-0 flex-1 flex-col">
          <SidebarContent>
            {config.sections.map((section, index) => (
              <SidebarNavSection
                key={section.key}
                section={section}
                pathname={pathname}
                onNavigate={closeMobile}
              >
                {index === lastIndex && (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      tooltip="Sign out"
                      onClick={onSignOut}
                      disabled={isSigningOut}
                      className={SIDEBAR_DANGER_ITEM_CLASS}
                    >
                      <LogOut />
                      <span>{isSigningOut ? "Signing out…" : "Sign out"}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}
              </SidebarNavSection>
            ))}
          </SidebarContent>
        </nav>

        <SidebarFooter>
          <SidebarUserCard user={user} />
        </SidebarFooter>
      </div>
    </Sidebar>
  );
}
