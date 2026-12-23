import { FileQuestion, FileUser, History, LayoutDashboard, ListChecks, MessagesSquare, Users } from "lucide-react";

import { DASHBOARD_ROUTE } from "@/modules/auth/session/auth-session";
import type { Role } from "@/modules/auth/types/auth.types";
import type { SidebarConfig } from "@/shared/sidebar/types/sidebar.types";

/**
 * Sidebar contents per role. Edit these lists to add, remove, rename, reorder or re-icon items;
 * each section is rendered as its own group under its `label` header.
 */
const APP_NAME = "Cuewise";

const USER_SIDEBAR: SidebarConfig = {
  brand: { name: APP_NAME, href: DASHBOARD_ROUTE },
  sections: [
    {
      key: "main",
      label: "Menu",
      items: [
        { key: "dashboard", title: "Dashboard", href: DASHBOARD_ROUTE, icon: LayoutDashboard, description: "Your practice at a glance." },
        {
          key: "interviews",
          title: "AI Mock Interview",
          href: "/interviews",
          icon: MessagesSquare,
          description: "Practice with questions matched to your role and level.",
        },
        {
          key: "custom-interviewer",
          title: "Custom Interviewer",
          href: "/custom-interviewer",
          icon: ListChecks,
          description: "Practise the questions you were given.",
        },
        { key: "history", title: "History", href: "/history", icon: History, description: "Your past interviews." },
        {
          key: "resume",
          title: "Résumé",
          href: "/resume",
          icon: FileUser,
          description: "Your profile from your résumé, for résumé-aware interviews.",
        },
      ],
    },
    // Progress and Settings are hidden until their pages exist. The section stays: Sign out is added to the last one.
    { key: "secondary", label: "Account", items: [] },
  ],
};

const ADMIN_SIDEBAR: SidebarConfig = {
  brand: { name: APP_NAME, href: "/admin" },
  sections: [
    {
      key: "main",
      label: "Menu",
      items: [
        { key: "dashboard", title: "Dashboard", href: "/admin", icon: LayoutDashboard, exact: true },
        { key: "users", title: "Users", href: "/admin/users", icon: Users },
        { key: "questions", title: "Questions", href: "/admin/questions", icon: FileQuestion },
      ],
    },
    // Settings is hidden until its page exists.
    { key: "secondary", label: "Account", items: [] },
  ],
};

export const SIDEBAR_BY_ROLE: Record<Role, SidebarConfig> = {
  user: USER_SIDEBAR,
  admin: ADMIN_SIDEBAR,
};

export const ROLE_LABELS: Record<Role, string> = {
  user: "User",
  admin: "Admin",
};
