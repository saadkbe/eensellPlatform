"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

export type CampusZone =
  | "lessons"
  | "workspace"
  | "challenge"
  | "community"
  | "dashboard";

export interface ActiveBuilder {
  id: string;
  name: string;
  initials: string;
  imageUrl: string | null;
  zone: CampusZone;
}

export interface CampusWinItem {
  id: string;
  type: "lesson" | "homework" | "community";
  studentName: string;
  initials: string;
  imageUrl: string | null;
  headline: string;
  sublabel: string;
  timestamp: string; // ISO string for hydration-safe client formatting
  href: string;
}

export interface CampusPulseData {
  activeNow: ActiveBuilder[];
  activeTodayCount: number;
  lessonsCompletedToday: number;
  wins: CampusWinItem[];
}

function formatDisplayName(firstName?: string | null, lastName?: string | null): {
  name: string;
  initials: string;
} {
  const f = (firstName || "").trim();
  const l = (lastName || "").trim();
  if (f && l) {
    return {
      name: `${f} ${l[0].toUpperCase()}.`,
      initials: `${f[0]}${l[0]}`.toUpperCase(),
    };
  }
  if (f) {
    return {
      name: f,
      initials: f.slice(0, 2).toUpperCase(),
    };
  }
  return { name: "Builder", initials: "EU" };
}

function classifyZone(path: string): CampusZone {
  if (path.startsWith("/workspace")) return "workspace";
  if (path.includes("/modules")) return "lessons";
  if (path.includes("/challenge")) return "challenge";
  if (path.includes("/community")) return "community";
  return "dashboard";
}

export async function getCampusPulseData(): Promise<CampusPulseData> {
  const { userId } = await auth();
  if (!userId) {
    return {
      activeNow: [],
      activeTodayCount: 0,
      lessonsCompletedToday: 0,
      wins: [],
    };
  }

  const now = new Date();
  const fifteenMinsAgo = new Date(now.getTime() - 15 * 60 * 1000);
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);
  const todayDateStr = now.toISOString().split("T")[0];

  const [
    recentActivities,
    activeTodayCount,
    lessonsCompletedToday,
    recentLessons,
    recentHomeworks,
    recentPosts,
  ] = await Promise.all([
    db.userActivity.findMany({
      where: {
        timestamp: { gte: fifteenMinsAgo },
        user: { status: "ACTIVE" },
      },
      orderBy: { timestamp: "desc" },
      take: 40,
      select: {
        userId: true,
        path: true,
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            imageUrl: true,
          },
        },
      },
    }),
    db.userSession.count({
      where: { date: todayDateStr },
    }),
    db.progress.count({
      where: {
        isCompleted: true,
        watchedAt: { gte: startOfToday },
      },
    }),
    db.progress.findMany({
      where: {
        isCompleted: true,
        user: { status: "ACTIVE" },
      },
      orderBy: { watchedAt: "desc" },
      take: 8,
      select: {
        id: true,
        watchedAt: true,
        user: {
          select: {
            firstName: true,
            lastName: true,
            imageUrl: true,
          },
        },
        lesson: {
          select: {
            id: true,
            title: true,
            moduleId: true,
            module: {
              select: { title: true },
            },
          },
        },
      },
    }),
    db.homework.findMany({
      where: {
        status: "APPROVED",
        user: { status: "ACTIVE" },
      },
      orderBy: { updatedAt: "desc" },
      take: 4,
      select: {
        id: true,
        updatedAt: true,
        user: {
          select: {
            firstName: true,
            lastName: true,
            imageUrl: true,
          },
        },
        lesson: {
          select: {
            id: true,
            title: true,
            moduleId: true,
          },
        },
      },
    }),
    db.communityPost.findMany({
      where: {
        author: { status: "ACTIVE" },
      },
      orderBy: { createdAt: "desc" },
      take: 4,
      select: {
        id: true,
        title: true,
        createdAt: true,
        author: {
          select: {
            firstName: true,
            lastName: true,
            imageUrl: true,
          },
        },
      },
    }),
  ]);

  // Deduplicate active builders preserving their latest zone
  const seenUserIds = new Set<string>();
  const activeNow: ActiveBuilder[] = [];
  for (const act of recentActivities) {
    if (seenUserIds.has(act.userId)) continue;
    seenUserIds.add(act.userId);
    const { name, initials } = formatDisplayName(
      act.user.firstName,
      act.user.lastName
    );
    activeNow.push({
      id: act.user.id,
      name,
      initials,
      imageUrl: act.user.imageUrl,
      zone: classifyZone(act.path),
    });
    if (activeNow.length >= 12) break;
  }

  // Merge real student wins sorted by timestamp desc
  const wins: CampusWinItem[] = [];

  for (const p of recentLessons) {
    const { name, initials } = formatDisplayName(p.user.firstName, p.user.lastName);
    wins.push({
      id: `lesson-${p.id}`,
      type: "lesson",
      studentName: name,
      initials,
      imageUrl: p.user.imageUrl,
      headline: p.lesson.title,
      sublabel: p.lesson.module.title,
      timestamp: p.watchedAt.toISOString(),
      href: `/dashboard/modules/${p.lesson.moduleId}/${p.lesson.id}`,
    });
  }

  for (const hw of recentHomeworks) {
    const { name, initials } = formatDisplayName(hw.user.firstName, hw.user.lastName);
    wins.push({
      id: `hw-${hw.id}`,
      type: "homework",
      studentName: name,
      initials,
      imageUrl: hw.user.imageUrl,
      headline: hw.lesson.title,
      sublabel: "Homework Approved",
      timestamp: hw.updatedAt.toISOString(),
      href: `/dashboard/modules/${hw.lesson.moduleId}/${hw.lesson.id}`,
    });
  }

  for (const post of recentPosts) {
    const { name, initials } = formatDisplayName(
      post.author.firstName,
      post.author.lastName
    );
    wins.push({
      id: `post-${post.id}`,
      type: "community",
      studentName: name,
      initials,
      imageUrl: post.author.imageUrl,
      headline: post.title,
      sublabel: "Community Post",
      timestamp: post.createdAt.toISOString(),
      href: "/dashboard/community",
    });
  }

  wins.sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return {
    activeNow,
    activeTodayCount: Math.max(activeTodayCount, activeNow.length),
    lessonsCompletedToday,
    wins: wins.slice(0, 8),
  };
}
