import { AppNavbar } from "@/components/layout/app-navbar";
import { OrgSidebar } from "@/components/layout/sidebar-org";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { auth } from "@/lib/auth/server";
import { getUserBoards, getUserOrg } from "@repo/db";
import { notFound, redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function OrgLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ orgId: string }>;
}) {
  const { orgId } = await params;
  const { data: session, error } = await auth.getSession();
  const user = session?.user;

  if (error) {
    console.error(error);
    throw new Error("Could not load your session.");
  }

  if (!user) {
    redirect("/auth/sign-in");
  }

  const org = await getUserOrg(user.id, orgId);

  if (!org) {
    notFound();
  }

  const boards: { id: string; title: string }[] = await getUserBoards(
    user.id,
    orgId,
  );

  return (
    <SidebarProvider>
      <OrgSidebar orgId={orgId} boards={boards} />
      <SidebarInset>
        <AppNavbar
          name={user.name}
          email={user.email}
          org={org}
          image={user.image}
        />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
