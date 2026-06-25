import type { ReactNode } from "react";
import { AppSidebar } from "./app-sidebar";
import { AppHeader } from "./app-header";

interface AppShellProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  noPadding?: boolean;
}

export function AppShell({ title, subtitle, children, noPadding }: AppShellProps) {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <AppHeader title={title} subtitle={subtitle} />
        <main className={noPadding ? "flex-1 min-h-0" : "flex-1 p-6 lg:p-8"}>{children}</main>
      </div>
    </div>
  );
}
