import { WorkspaceSidebar } from "@/components/workspace/workspace-sidebar";
import { WorkspaceTopBar } from "@/components/workspace/workspace-topbar";
import { WorkspaceThemeInit } from "@/components/workspace/workspace-theme-init";
import { WorkspaceLayoutWrapper, WorkspaceMainWrapper } from "@/components/workspace/workspace-layout-wrapper";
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

  // 2. Only Admins, explicit PRO, or ACTIVE users within their 7-day trial or active pass get access
  const isAdmin = dbUser.role === "ADMIN";
  const isExplicitPro = dbUser.isPro || dbUser.tier === "PRO";
  let hasActiveWorkspace = isAdmin || isExplicitPro;

  if (!hasActiveWorkspace && dbUser.status === "ACTIVE") {
    // 7-day free trial countdown starts when the student first lands on the workspace dashboard
    if (!dbUser.workspaceTrialStartedAt) {
      const now = new Date();
      const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

      await db.user.update({
        where: { id: dbUser.id },
        data: {
          workspaceTrialStartedAt: now,
          workspaceExpiresAt: sevenDaysFromNow,
        },
      });

      dbUser.workspaceTrialStartedAt = now;
      dbUser.workspaceExpiresAt = sevenDaysFromNow;
      hasActiveWorkspace = true;
    } else if (dbUser.workspaceExpiresAt) {
      hasActiveWorkspace = new Date() <= new Date(dbUser.workspaceExpiresAt);
    }
  }

  if (!hasActiveWorkspace) {
    redirect("/dashboard?workspace_expired=true");
  }

  return (
    <WorkspaceLayoutWrapper>
      <WorkspaceThemeInit />
      {/* Left / Right Sidebar */}
      <WorkspaceSidebar />

      {/* Main Viewport with sticky topbar */}
      <WorkspaceMainWrapper>
        <WorkspaceTopBar />
        <div className="flex-1 min-w-0">
          {children}
        </div>
      </WorkspaceMainWrapper>
    </WorkspaceLayoutWrapper>
  );
}
