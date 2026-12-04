"use client";

import Link from "next/link";

import { signOut } from "@/app/auth/sign-out/actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarTrigger } from "@/components/ui/sidebar";

type NavbarOrg = {
  id: string;
  title: string;
  role: "admin" | "member";
};

export function AppNavbar({
  name,
  email,
  org,
  image,
}: {
  name: string;
  email: string;
  image?: string | null;
  org?: NavbarOrg;
}) {
  return (
    <header className="flex h-14 items-center justify-between gap-4 border-b px-4">
      <div className="flex min-w-0 items-center gap-3">
        {/* Opens and closes the sidebar */}
        <SidebarTrigger />

        {org && (
          <div className="flex min-w-0 items-center gap-2 text-sm">
            <span className="text-muted-foreground/50">/</span>
            <Link
              href={`/orgs/${org.id}`}
              className="truncate font-medium hover:underline"
            >
              {org.title}
            </Link>
            <Badge variant="outline" className="capitalize">
              {org.role}
            </Badge>
          </div>
        )}
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger className="rounded-full" aria-label="Account menu">
          <Avatar>
            {image && <AvatarImage src={image} alt={name} />}
            {/* Shown when there's no picture, or it fails to load */}
            <AvatarFallback>
              {(name || email).charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuLabel>
              <p>{name}</p>
              <p className="text-xs font-normal text-muted-foreground">
                {email}
              </p>
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => signOut()}>
            Sign Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
