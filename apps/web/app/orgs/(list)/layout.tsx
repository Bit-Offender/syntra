import { AppNavbar } from "@/components/layout/app-navbar";
import { OrgsSidebar } from "@/components/layout/orgs-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { auth } from "@/lib/auth/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function OrgsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, error } = await auth.getSession();
  const user = session?.user;

  if (error) {
    console.error(error);
  }

  if (!user) {
    redirect("/auth/sign-in");
  }

  return (
    <SidebarProvider>
      <OrgsSidebar />
      <SidebarInset>
        <AppNavbar name={user.name} email={user.email} />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
