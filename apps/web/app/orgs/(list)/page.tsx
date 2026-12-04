import Link from "next/link";

import { CreateOrgDialog } from "@/components/orgs/create-org-dialog";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { auth } from "@/lib/auth/server";
import { redirect } from "next/navigation";
import { getUserOrgs } from "@repo/db";

export const dynamic = "force-dynamic";

export default async function OrgsPage() {
  const { data: session, error } = await auth.getSession();
  const user = session?.user;

  if (error) {
    console.error(error);
    throw new Error("Could not load your session.");
  }

  if (!user) {
    redirect("/auth/sign-in");
  }

  const orgs = await getUserOrgs(user.id);

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Your organisations
          </h1>
          <p className="text-sm text-muted-foreground">
            Pick one to see its boards.
          </p>
        </div>
        <CreateOrgDialog />
      </div>

      {orgs.length === 0 ? (
        <p className="rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">
          You are not in any organisation yet. Create one to get started.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {orgs.map((org) => (
            <Link key={org.id} href={`/orgs/${org.id}`}>
              <Card className="transition-colors hover:bg-accent">
                <CardHeader>
                  <CardTitle>{org.title}</CardTitle>
                  <CardDescription className="capitalize">
                    {org.role}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
