"use client";

import { AppShell } from "@/lib/components/ui/app-shell";
import { APP_TABS } from "./app-tabs";

import { useCatalog } from "@/services/app/state/catalog";
import { useUser, type User } from "@/services/app/state/user";

/**
 * AppLayoutClient Component
 *
 * App service client layout:
 * - Hydrate server-resolved basic user data before the first state read.
 * - Render app UI such as the header and navigation.
 *
 * Storefront UI lives in the child page and shell components.
 */
export function AppLayoutClient({
  children,
  initialUser,
}: {
  children: React.ReactNode;
  initialUser: User | null;
}) {
  // Do not subscribe to user state in this adapter; children own subscriptions and UI.
  // null is a successful confirmed anonymous result; do not skip it with hydrate(null).
  useUser.hydrate({ me: { data: initialUser } });

  return <Shell>{children}</Shell>;
}

function Shell({ children }: { children: React.ReactNode }) {
  const catalog = useCatalog((s) => ({ actions: s.actions }));
  return (
    <AppShell
      className="lk-shop"
      tabs={APP_TABS}
      onRefresh={() => catalog.actions.refresh()}
    >
      {children}
    </AppShell>
  );
}
