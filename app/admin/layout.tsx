import type { Metadata } from "next";
import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export const metadata: Metadata = {
  title: "Administration | Suntrail",
  robots: { index: false, follow: false },
};

// If your <html> tag only exists in app/[locale]/layout.tsx, wrap this in
// <html lang="fr"><body>…</body></html> and import your global CSS here.
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-3 border-b px-6">
          <SidebarTrigger className="size-10 shrink-0" />
          <Separator orientation="vertical" className="h-6" />
          <span className="text-base font-medium">Administration</span>
        </header>
        <div className="min-h-0 flex-1">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
