import { WorkspaceSidebar } from "@/components/workspace/workspace-sidebar";
import { WorkspaceTopBar } from "@/components/workspace/workspace-topbar";
import { WorkspaceThemeInit } from "@/components/workspace/workspace-theme-init";
import { WorkspaceLayoutWrapper, WorkspaceMainWrapper } from "@/components/workspace/workspace-layout-wrapper";
import { WorkspaceAccessGate } from "@/components/workspace/workspace-access-gate";
import { Metadata } from "next";
import { getOrCreateUser } from "@/actions/user.actions";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";

export const metadata: Metadata = {
  title: "Eensell Workspace | Agency Operating System",
  description:
    "Agency operating system: scrape client leads, manage outreach CRM, create sheets, draft emails, and track agency MRR.",
};

export default async function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const dbUser = await getOrCreateUser();

  if (!dbUser) {
    redirect("/sign-in");
  }

  // STRICT ACCESS CHECK:
  // 1. Any user who is NOT ACTIVE is blocked immediately
  if (dbUser.role !== "ADMIN" && dbUser.status !== "ACTIVE") {
    redirect("/pending");
  }

  // 2. Determine 3-Month Premium Access Gate State
  // Admins & explicit PRO users always have unrestricted access.
  const isAdmin = dbUser.role === "ADMIN";
  const isExplicitPro = dbUser.isPro || dbUser.tier === "PRO";

  let gateMode: "start" | "expired" | null = null;
  let savedCounts = { leads: 0, retainers: 0, invoices: 0 };

  if (!isAdmin && !isExplicitPro && dbUser.status === "ACTIVE") {
    if (!dbUser.workspaceTrialStartedAt) {
      // First visit: show popup to explicitly start the 3-month (90-day) premium countdown
      gateMode = "start";
    } else if (
      dbUser.workspaceExpiresAt &&
      new Date() > new Date(dbUser.workspaceExpiresAt)
    ) {
      // After 3 months: all student data stays 100% saved in DB, but upgrade is required to unlock
      gateMode = "expired";
      const [leads, retainers, invoices] = await Promise.all([
        db.workspaceLead.count({ where: { userId: dbUser.id } }),
        db.workspaceRetainer.count({ where: { userId: dbUser.id } }),
        db.workspaceInvoice.count({ where: { userId: dbUser.id } }),
      ]);
      savedCounts = { leads, retainers, invoices };
    }
  }

  return (
    <WorkspaceLayoutWrapper>
      <WorkspaceThemeInit />

      {gateMode && (
        <WorkspaceAccessGate
          mode={gateMode}
          studentName={dbUser.firstName || "Founder"}
          savedCounts={savedCounts}
        />
      )}

      {/* Left / Right Sidebar */}
      <div className={gateMode ? "pointer-events-none select-none" : undefined}>
        <WorkspaceSidebar />
      </div>

      {/* Main Viewport with sticky topbar */}
      <WorkspaceMainWrapper>
        <div
          className={
            gateMode
              ? "pointer-events-none select-none overflow-hidden max-h-screen"
              : "flex-1 flex flex-col min-w-0"
          }
        >
          <WorkspaceTopBar />
          <div className="flex-1 min-w-0">{children}</div>
        </div>
      </WorkspaceMainWrapper>
    </WorkspaceLayoutWrapper>
  );
}
