import { AppNavbar } from "@/components/layout/app-navbar";
import { OrgsSidebar } from "@/components/layout/orgs-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function OrgsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();

  return (
    <SidebarProvider>
      <OrgsSidebar />
      <SidebarInset>
        <AppNavbar name={user.name} email={user.email} image={user.image} />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
