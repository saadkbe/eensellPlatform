import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { DashboardClient } from "@/components/dashboard/home/dashboard-client";
import { getLeaderboard } from "@/actions/user.actions";
import { getUserChallengeProgress } from "@/actions/challenge.actions";
import { getUserStreak } from "@/actions/streak.actions";
import { getCampusPulseData } from "@/actions/campus.actions";

import { TranslationKey } from "@/lib/translations";

export const dynamic = "force-dynamic";

function getGreetingKey(): TranslationKey {
  const hour = new Date().getHours();
  if (hour < 12) return "dash_greeting_morning";
  if (hour < 18) return "dash_greeting_afternoon";
  return "dash_greeting_evening";
}

export default async function DashboardPage() {
  const { userId } = await auth();

  // Fire queries in parallel
  const [
    dbUser,
    totalModules,
    totalLessons,
    announcements,
    upcomingCall,
    totalResources,
    leaderboard,
    recentProgress,
    challengeProgress,
    streakData,
    campusPulse,
  ] = await Promise.all([
    db.user.findUnique({
      where: { clerkId: userId || "" },
      include: {
        progress: {
          where: { isCompleted: true },
          select: { id: true },
        },
      },
    }),
    db.module.count({ where: { isPublished: true } }),
    db.lesson.count({ where: { isPublished: true } }),
    db.announcement.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
    db.liveCall.findFirst({
      where: { scheduledAt: { gte: new Date() }, isCompleted: false },
      orderBy: { scheduledAt: "asc" },
    }),
    db.resource.count(),
    getLeaderboard(),
    db.progress.findMany({
      where: { user: { clerkId: userId || "" } },
      orderBy: { watchedAt: "desc" },
      take: 5,
      include: { lesson: { include: { module: true } } },
    }),
    getUserChallengeProgress(),
    getUserStreak(),
    getCampusPulseData(),
  ]);

  const firstName = dbUser?.firstName || "there";
  const studentName = [dbUser?.firstName, dbUser?.lastName].filter(Boolean).join(" ") || "Student";
  const completedLessons = dbUser?.progress.length || 0;
  const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  // Find the most recent non-completed lesson for "Continue Learning"
  const inProgressResult = await db.progress.findFirst({
    where: { user: { clerkId: userId || "" }, isCompleted: false },
    orderBy: { watchedAt: "desc" },
    include: { lesson: { include: { module: true } } },
  });

  const continueLesson = inProgressResult?.lesson;
  const continueModule = inProgressResult?.lesson?.module;

  return (
    <DashboardClient
      firstName={firstName}
      studentName={studentName}
      userClerkId={userId}
      greetingKey={getGreetingKey()}
      totalModules={totalModules}
      completedLessons={completedLessons}
      progressPercent={progressPercent}
      totalResources={totalResources}
      continueLesson={continueLesson}
      continueModule={continueModule}
      totalLessons={totalLessons}
      announcements={announcements}
      upcomingCall={upcomingCall}
      recentlyWatched={recentProgress}
      leaderboard={leaderboard}
      challengeProgress={challengeProgress}
      streakData={streakData}
      campusPulse={campusPulse}
      userTier={dbUser?.tier}
    />
  );
}
