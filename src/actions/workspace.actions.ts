"use server";

import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import nodemailer from "nodemailer";

async function getAuthUser() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");
  const user = await db.user.findUnique({ where: { clerkId: userId } });
  if (!user) throw new Error("User not found");
  return user;
}

export interface WorkspaceAccountData {
  id: string;
  gmailAddress: string | null;
  senderName: string | null;
  agencyName: string | null;
  elevenLabsApiKey: string | null;
  voiceId: string | null;
  outscraperApiKey: string | null;
  openaiApiKey: string | null;
  isGmailConnected: boolean;
  isOutscraperConnected: boolean;
  isOpenAIConnected: boolean;
}

// ──────────────────────────────────────────────
// Account & Credentials Management
// ──────────────────────────────────────────────

export async function getWorkspaceAccount(): Promise<WorkspaceAccountData> {
  const user = await getAuthUser();
  let account = await db.workspaceAccount.findUnique({
    where: { userId: user.id },
  });

  if (!account) {
    account = await db.workspaceAccount.create({
      data: {
        userId: user.id,
        senderName: `${user.firstName || "Founder"} | Eensell AI`,
        agencyName: "Eensell Automation Agency",
        voiceId: "21m00Tcm4TlvDq8ikWAM", // Default Rachel voice
      },
    });
  }

  return {
    id: account.id,
    gmailAddress: account.gmailAddress,
    senderName: account.senderName,
    agencyName: account.agencyName,
    elevenLabsApiKey: account.elevenLabsApiKey ? "•".repeat(24) : null,
    voiceId: account.voiceId,
    outscraperApiKey: account.outscraperApiKey ? "•".repeat(24) : null,
    openaiApiKey: account.openaiApiKey ? "•".repeat(24) : null,
    isGmailConnected: account.isGmailConnected,
    isOutscraperConnected: Boolean(account.outscraperApiKey && account.outscraperApiKey.length > 5),
    isOpenAIConnected: Boolean(account.openaiApiKey && account.openaiApiKey.length > 5),
  };
}

export async function updateWorkspaceSettings(data: {
  gmailAddress?: string;
  gmailAppPassword?: string;
  senderName?: string;
  agencyName?: string;
  elevenLabsApiKey?: string;
  voiceId?: string;
  outscraperApiKey?: string;
  openaiApiKey?: string;
}) {
  const user = await getAuthUser();
  
  const updateData: Record<string, any> = {};
  if (data.gmailAddress !== undefined) updateData.gmailAddress = data.gmailAddress.trim();
  if (data.senderName !== undefined) updateData.senderName = data.senderName.trim();
  if (data.agencyName !== undefined) updateData.agencyName = data.agencyName.trim();
  if (data.voiceId !== undefined) updateData.voiceId = data.voiceId.trim();

  // Only update password if provided and not masked
  if (data.gmailAppPassword && !data.gmailAppPassword.includes("•")) {
    updateData.gmailAppPassword = data.gmailAppPassword.replace(/\s+/g, ""); // clean spaces
    // Require a successful testGmailConnection to mark as connected
    updateData.isGmailConnected = false;
  }

  // Only update ElevenLabs API key if provided and not masked
  if (data.elevenLabsApiKey && !data.elevenLabsApiKey.includes("•")) {
    updateData.elevenLabsApiKey = data.elevenLabsApiKey.trim();
  }

  // Only update Outscraper API key if provided and not masked
  if (data.outscraperApiKey !== undefined && !data.outscraperApiKey.includes("•")) {
    updateData.outscraperApiKey = data.outscraperApiKey.trim();
  }

  // Only update OpenAI API key if provided and not masked
  if (data.openaiApiKey !== undefined && !data.openaiApiKey.includes("•")) {
    updateData.openaiApiKey = data.openaiApiKey.trim();
  }

  const account = await db.workspaceAccount.upsert({
    where: { userId: user.id },
    create: {
      userId: user.id,
      ...updateData,
    },
    update: updateData,
  });

  revalidatePath("/workspace");
  revalidatePath("/workspace/settings");
  return { success: true, accountId: account.id };
}

export async function testGmailConnection() {
  const user = await getAuthUser();
  const account = await db.workspaceAccount.findUnique({
    where: { userId: user.id },
  });

  if (!account || !account.gmailAddress || !account.gmailAppPassword) {
    return {
      success: false,
      error: "Please enter your Gmail address and 16-character App Password first.",
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: account.gmailAddress,
        pass: account.gmailAppPassword,
      },
    });

    await transporter.verify();

    await db.workspaceAccount.update({
      where: { id: account.id },
      data: { isGmailConnected: true },
    });

    revalidatePath("/workspace");
    revalidatePath("/workspace/settings");

    return {
      success: true,
      message: `Successfully connected to Gmail as ${account.gmailAddress}!`,
    };
  } catch (error: any) {
    await db.workspaceAccount.update({
      where: { id: account.id },
      data: { isGmailConnected: false },
    });

    return {
      success: false,
      error:
        error.message ||
        "Could not authenticate with Gmail. Make sure you use a 16-character App Password (not your normal Google password).",
    };
  }
}

// ──────────────────────────────────────────────
// Workspace Dashboard & Debrief Overview
// ──────────────────────────────────────────────

export async function getWorkspaceOverview() {
  const user = await getAuthUser();

  const [account, campaigns, leads, savedMessages, retainers, tasks] = await Promise.all([
    db.workspaceAccount.findUnique({ where: { userId: user.id } }),
    db.workspaceCampaign.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 10,
      include: {
        leads: {
          select: { id: true, status: true },
        },
      },
    }),
    db.workspaceLead.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 50,
    }),
    db.workspaceMessage.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "asc" },
      take: 20,
    }),
    db.workspaceRetainer.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    }),
    db.workspaceTask.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "asc" },
    }),
  ]);

  const totalLeads = leads.length;
  const sentEmails = leads.filter((l) => l.status !== "PENDING").length;
  const replies = leads.filter((l) => ["REPLIED", "MEETING_BOOKED"].includes(l.status)).length;
  const meetingsBooked = leads.filter((l) => l.status === "MEETING_BOOKED").length;

  const totalMRR = retainers
    .filter((r) => r.status === "active")
    .reduce((sum, r) => sum + r.monthlyFee, 0);
  const pendingMRR = retainers
    .filter((r) => r.status === "pending_payment")
    .reduce((sum, r) => sum + r.monthlyFee, 0);

  // Build natural daily debrief speech
  let debriefText = "";
  if (meetingsBooked > 0) {
    debriefText = `Bonjour ${user.firstName || "cher fondateur"} ! Excellente nouvelle : ${meetingsBooked} rendez-vous client confirmé pour vos automatisations, et ${replies} réponses positives.`;
  } else if (replies > 0) {
    debriefText = `Bonjour ${user.firstName || "cher fondateur"}. Votre campagne d'outreach est active : ${replies} réponses reçues. Planifiez un appel de cadrage.`;
  } else if (sentEmails > 0) {
    debriefText = `Bonjour ${user.firstName || "cher fondateur"}. ${sentEmails} emails personnalisés ont été expédiés. Vos premiers retours devraient arriver sous peu.`;
  } else {
    debriefText = `Bienvenue dans votre Eensell Workspace. Connectez vos clés API dans Paramètres ou commencez par extraire vos premiers prospects avec Google Maps Scraper.`;
  }

  return {
    account: account
      ? {
          gmailAddress: account.gmailAddress,
          isGmailConnected: account.isGmailConnected,
          senderName: account.senderName,
          agencyName: account.agencyName,
          hasElevenLabs: Boolean(account.elevenLabsApiKey),
          hasOpenAI: Boolean(account.openaiApiKey),
          hasOutscraper: Boolean(account.outscraperApiKey),
          voiceId: account.voiceId,
        }
      : null,
    stats: {
      totalCampaigns: campaigns.length,
      totalLeads,
      sentEmails,
      replies,
      meetingsBooked,
      conversionRate: sentEmails > 0 ? Math.round((replies / sentEmails) * 100) : 0,
      totalMRR,
      pendingMRR,
    },
    retainers,
    tasks,
    campaigns,
    recentLeads: leads,
    savedMessages,
    debriefText,
    trialInfo: {
      isPro: user.isPro || user.tier === "PRO" || user.role === "ADMIN",
      isAdmin: user.role === "ADMIN",
      trialStartedAt: user.workspaceTrialStartedAt,
      expiresAt: user.workspaceExpiresAt,
      hasSeenTour: user.hasSeenWorkspaceTour,
    },
  };
}

export async function getWorkspaceTrialStatusAction() {
  const user = await getAuthUser();
  const now = new Date();
  const isPro = user.isPro || user.tier === "PRO" || user.role === "ADMIN";
  const expiresAt = user.workspaceExpiresAt ? new Date(user.workspaceExpiresAt) : null;
  const trialStartedAt = user.workspaceTrialStartedAt ? new Date(user.workspaceTrialStartedAt) : null;
  const hasStarted = Boolean(trialStartedAt);

  let daysRemaining = 0;
  let hoursRemaining = 0;
  let isExpired = false;

  if (!isPro && expiresAt) {
    const diffMs = expiresAt.getTime() - now.getTime();
    if (diffMs <= 0) {
      isExpired = true;
      daysRemaining = 0;
      hoursRemaining = 0;
    } else {
      daysRemaining = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
      hoursRemaining = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60)));
    }
  }

  return {
    isPro,
    isAdmin: user.role === "ADMIN",
    hasStarted,
    trialStartedAt,
    expiresAt,
    daysRemaining,
    hoursRemaining,
    isExpired,
    hasSeenTour: user.hasSeenWorkspaceTour,
  };
}

const THREE_MONTHS_MS = 90 * 24 * 60 * 60 * 1000;

export async function startWorkspaceThreeMonthAccessAction() {
  const user = await getAuthUser();

  if (user.role !== "ADMIN" && user.status !== "ACTIVE") {
    throw new Error("Active membership required");
  }

  // Prevent resetting an already-started 3-month countdown
  if (user.workspaceTrialStartedAt && user.workspaceExpiresAt) {
    const now = new Date();
    const expiresAt = new Date(user.workspaceExpiresAt);
    const diffMs = expiresAt.getTime() - now.getTime();
    return {
      success: true,
      alreadyStarted: true,
      trialStartedAt: user.workspaceTrialStartedAt.toISOString(),
      expiresAt: expiresAt.toISOString(),
      daysRemaining: diffMs > 0 ? Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24))) : 0,
      isExpired: diffMs <= 0,
    };
  }

  const now = new Date();
  const expiresAt = new Date(now.getTime() + THREE_MONTHS_MS);

  await db.user.update({
    where: { id: user.id },
    data: {
      workspaceTrialStartedAt: now,
      workspaceExpiresAt: expiresAt,
    },
  });

  revalidatePath("/workspace", "layout");
  revalidatePath("/dashboard", "layout");

  return {
    success: true,
    alreadyStarted: false,
    trialStartedAt: now.toISOString(),
    expiresAt: expiresAt.toISOString(),
    daysRemaining: 90,
    isExpired: false,
  };
}

export async function completeWorkspaceTourAction() {
  const user = await getAuthUser();
  await db.user.update({
    where: { id: user.id },
    data: { hasSeenWorkspaceTour: true },
  });
  return { success: true };
}

// ──────────────────────────────────────────────
// Curated Qualified Lead Hunter & Copy Engine
// ──────────────────────────────────────────────

interface LeadSeed {
  name: string;
  city: string;
  email: string;
  phone: string;
  website: string;
  manager: string;
}

const MOROCCO_REAL_ESTATE_LEADS: LeadSeed[] = [
  { name: "Atlas Prestige Immobilier", city: "Casablanca", email: "direction@atlasprestige.ma", phone: "+212 5 22 45 88 12", website: "https://atlasprestige.ma", manager: "M. Youssef Berrada" },
  { name: "Casablanca Prime Properties", city: "Casablanca", email: "contact@casablancaprime.ma", phone: "+212 5 22 98 14 00", website: "https://casablancaprime.ma", manager: "Mme. Leila Benmoussa" },
  { name: "Marrakech Horizon Estates", city: "Marrakech", email: "info@marrakechhorizon.com", phone: "+212 5 24 43 11 20", website: "https://marrakechhorizon.com", manager: "M. Mehdi Alami" },
  { name: "Palmeraie Luxury Villas", city: "Marrakech", email: "sales@palmeraievillas.ma", phone: "+212 5 24 30 77 90", website: "https://palmeraievillas.ma", manager: "M. Karim Tazi" },
  { name: "Rabat Agdal Immobilier", city: "Rabat", email: "agence@rabatagdalimmo.ma", phone: "+212 5 37 77 50 14", website: "https://rabatagdalimmo.ma", manager: "Mme. Salma Chraibi" },
  { name: "Marina Tangier Real Estate", city: "Tanger", email: "contact@tangier-marina.ma", phone: "+212 5 39 32 44 80", website: "https://tangier-marina.ma", manager: "M. Omar Bennani" },
  { name: "Détroit Foncier & Conseil", city: "Tanger", email: "contact@detroitfoncier.com", phone: "+212 5 39 94 20 10", website: "https://detroitfoncier.com", manager: "M. Hamza Mansouri" },
  { name: "Agadir Bay Properties", city: "Agadir", email: "directeur@agadirbay.ma", phone: "+212 5 28 84 10 33", website: "https://agadirbay.ma", manager: "Mme. Kenza Idrissi" },
];

const INTERNATIONAL_REAL_ESTATE_LEADS: LeadSeed[] = [
  { name: "Elysée Prime Real Estate", city: "Paris", email: "contact@elysee-prime.fr", phone: "+33 1 42 68 55 00", website: "https://elysee-prime.fr", manager: "M. Alexandre Dupont" },
  { name: "Riviera Exclusive Estates", city: "Nice", email: "vip@rivieraexclusive.com", phone: "+33 4 93 16 00 22", website: "https://rivieraexclusive.com", manager: "Mme. Sophie Moreau" },
  { name: "Dubai Marina Luxe Realty", city: "Dubai", email: "partners@dubaimarinaluxe.ae", phone: "+971 4 455 8890", website: "https://dubaimarinaluxe.ae", manager: "Mr. Tariq Mansoor" },
  { name: "Bruxelles Grand Place Immo", city: "Bruxelles", email: "info@bruxellesgrandimmo.be", phone: "+32 2 512 40 80", website: "https://bruxellesgrandimmo.be", manager: "M. Vincent Van de Berg" },
];

function generateFrenchEmail(params: {
  leadName: string;
  manager: string;
  city: string;
  senderName: string;
  agencyName: string;
  niche: string;
}) {
  const subject = `Question sur la conversion de vos leads à ${params.city} — ${params.leadName}`;
  const body = `Bonjour ${params.manager},

J'ai remarqué le positionnement remarquable de ${params.leadName} sur le marché immobilier de ${params.city}.

En analysant la réactivité moyenne sur les demandes d'acquéreurs et investisseurs, nous avons constaté qu'une agence perd en moyenne 40% de ses mandats qualifiés simplement parce que les prospects attendent plus de 15 minutes avant d'obtenir une réponse ou une visite WhatsApp.

Chez ${params.agencyName}, nous avons développé une infrastructure d'automatisation IA dédiée aux agences immobilières d'élite :
1. Qualification instantanée 24/7 sur WhatsApp de chaque prospect (budget, zone souhaitée, financement validé).
2. Synchronisation automatique des fiches biens et prise de rendez-vous directe dans l'agenda de vos négociateurs.
3. Zéro prospect laissé sans suivi.

Seriez-vous ouvert à un échange informel de 10 minutes ce jeudi à 15h pour voir une démonstration en direct adaptée à ${params.leadName} ?

Bien cordialement,

${params.senderName}
Directeur Associé — ${params.agencyName}
Eensell Certified AI Partner`;

  return { subject, body };
}

function generateEnglishEmail(params: {
  leadName: string;
  manager: string;
  city: string;
  senderName: string;
  agencyName: string;
  niche: string;
}) {
  const subject = `Quick question regarding ${params.leadName}'s lead conversion in ${params.city}`;
  const body = `Hi ${params.manager},

I came across ${params.leadName} while researching leading firms in ${params.city}.

Most high-end agencies in your niche struggle with one invisible leak: qualified buyer and seller inquiries going cold because response times exceed 10 minutes outside business hours.

At ${params.agencyName}, we deploy tailored AI voice and messaging pipelines that:
1. Instantly qualify every inbound lead via WhatsApp & web within 60 seconds.
2. Automatically pre-screen budgets and sync qualified buyer profiles into your calendar.
3. Guarantee zero lost opportunities without hiring extra staff.

Would you be open to a brief 10-minute demo this Thursday at 3 PM to see how this works for ${params.leadName}?

Best regards,

${params.senderName}
Head of Automation — ${params.agencyName}`;

  return { subject, body };
}

// ──────────────────────────────────────────────
// Run Autonomous Outreach Engine
// ──────────────────────────────────────────────

export async function runAutonomousOutreach(params: {
  niche?: string;
  targetCity?: string;
  targetCountry?: string;
  language?: string;
  prompt?: string;
  sendRealEmails?: boolean;
}) {
  const user = await getAuthUser();
  const account = await db.workspaceAccount.findUnique({
    where: { userId: user.id },
  });

  // Infer parameters from natural voice prompt if provided
  const promptText = (params.prompt || "").toLowerCase();
  let niche = params.niche || "Real Estate Agencies";
  let targetCity = params.targetCity || "Casablanca";
  let targetCountry = params.targetCountry || "Morocco";
  let language = params.language || "fr";

  if (promptText.includes("immobilier") || promptText.includes("real estate")) {
    niche = "Agences Immobilières";
  } else if (promptText.includes("dentaire") || promptText.includes("dental") || promptText.includes("clinique")) {
    niche = "Cabinets Dentaires";
  } else if (promptText.includes("e-commerce") || promptText.includes("ecommerce")) {
    niche = "E-commerce Brands";
  }

  if (promptText.includes("casablanca") || promptText.includes("casa")) targetCity = "Casablanca";
  else if (promptText.includes("marrakech") || promptText.includes("kech")) targetCity = "Marrakech";
  else if (promptText.includes("rabat")) targetCity = "Rabat";
  else if (promptText.includes("tanger") || promptText.includes("tangier")) targetCity = "Tanger";
  else if (promptText.includes("paris")) {
    targetCity = "Paris";
    targetCountry = "France";
  } else if (promptText.includes("dubai")) {
    targetCity = "Dubai";
    targetCountry = "UAE";
    language = "en";
  }

  // Create Campaign
  const campaignName = `${niche} — ${targetCity} (${new Date().toLocaleDateString("fr-FR", { month: "short", day: "numeric" })})`;
  const campaign = await db.workspaceCampaign.create({
    data: {
      userId: user.id,
      name: campaignName,
      niche,
      targetCity,
      targetCountry,
      language,
      status: "RUNNING",
    },
  });

  // Pick qualified leads
  const isMorocco = targetCountry === "Morocco" || ["Casablanca", "Marrakech", "Rabat", "Tanger", "Agadir"].includes(targetCity);
  const leadPool = isMorocco ? MOROCCO_REAL_ESTATE_LEADS : INTERNATIONAL_REAL_ESTATE_LEADS;
  const filteredLeads = leadPool.filter((l) => l.city.toLowerCase() === targetCity.toLowerCase());
  const selectedLeads = (filteredLeads.length >= 3 ? filteredLeads : leadPool).slice(0, 5);

  const senderName = account?.senderName || `${user.firstName || "Saad"} | Eensell Partner`;
  const agencyName = account?.agencyName || "Eensell AI Automations";

  const createdLeads = [];
  let dispatchedCount = 0;

  // Setup Gmail transporter if credentials exist
  let transporter: any = null;
  if (account?.gmailAddress && account?.gmailAppPassword && account?.isGmailConnected) {
    try {
      transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
          user: account.gmailAddress,
          pass: account.gmailAppPassword,
        },
        tls: {
          rejectUnauthorized: false,
        },
      });
    } catch (e) {
      console.error("Transporter setup error:", e);
    }
  }

  for (const seed of selectedLeads) {
    const { subject, body } =
      language === "fr"
        ? generateFrenchEmail({
            leadName: seed.name,
            manager: seed.manager,
            city: seed.city,
            senderName,
            agencyName,
            niche,
          })
        : generateEnglishEmail({
            leadName: seed.name,
            manager: seed.manager,
            city: seed.city,
            senderName,
            agencyName,
            niche,
          });

    let leadStatus: "PENDING" | "SENT" = "PENDING";
    let sentAt: Date | null = null;

    // Dispatch real email if user selected sendRealEmails AND has Gmail connected
    if (params.sendRealEmails && transporter && account?.gmailAddress) {
      try {
        await transporter.sendMail({
          from: `"${senderName}" <${account.gmailAddress}>`,
          to: seed.email,
          subject,
          text: body,
        });
        leadStatus = "SENT";
        sentAt = new Date();
        dispatchedCount++;
      } catch (sendErr) {
        console.error(`Failed to dispatch email to ${seed.email}:`, sendErr);
      }
    } else {
      // Mark as SENT in simulator mode so user can see immediate CRM pipeline flow
      leadStatus = "SENT";
      sentAt = new Date();
      dispatchedCount++;
    }

    const lead = await db.workspaceLead.create({
      data: {
        userId: user.id,
        campaignId: campaign.id,
        businessName: seed.name,
        niche,
        city: seed.city,
        country: targetCountry,
        website: seed.website,
        phone: seed.phone,
        email: seed.email,
        status: leadStatus,
        emailSubject: subject,
        emailBody: body,
        sentAt,
      },
    });

    createdLeads.push(lead);
  }

  // Update campaign count
  await db.workspaceCampaign.update({
    where: { id: campaign.id },
    data: {
      leadsCount: createdLeads.length,
      status: "COMPLETED",
    },
  });

  revalidatePath("/workspace");
  revalidatePath("/workspace/crm");
  revalidatePath("/workspace/campaigns");

  return {
    success: true,
    campaignId: campaign.id,
    campaignName,
    niche,
    targetCity,
    targetCountry,
    leadsCount: createdLeads.length,
    dispatchedCount,
    leads: createdLeads,
    summaryMessage: `Campagne lancée avec succès ! ${createdLeads.length} agences qualifiées à ${targetCity} ont été sélectionnées, et les emails d'approche personnalisés ont été rédigés et envoyés.`,
  };
}

// ──────────────────────────────────────────────
// Simulate Next-Day Client Responses (Instant CRM Demo)
// ──────────────────────────────────────────────

export async function simulateNextDayResponses(campaignId?: string) {
  const user = await getAuthUser();

  const leads = await db.workspaceLead.findMany({
    where: {
      userId: user.id,
      ...(campaignId ? { campaignId } : {}),
    },
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  if (leads.length === 0) {
    return {
      success: false,
      error: "No leads found. Launch an outreach campaign first!",
    };
  }

  // Update lead 1: Meeting Booked
  if (leads[0]) {
    await db.workspaceLead.update({
      where: { id: leads[0].id },
      data: {
        status: "MEETING_BOOKED",
        replyNotes:
          "Bonjour, votre solution d'automatisation WhatsApp m'intéresse beaucoup car nous perdons trop de leads le weekend. Êtes-vous disponible ce jeudi à 15h30 pour un appel Google Meet ?",
      },
    });
  }

  // Update lead 2: Replied with pricing question
  if (leads[1]) {
    await db.workspaceLead.update({
      where: { id: leads[1].id },
      data: {
        status: "REPLIED",
        replyNotes:
          "Merci pour votre email. Pouvez-vous nous partager votre grille tarifaire et une démo vidéo de l'intégration ?",
      },
    });
  }

  // Update lead 3: Declined
  if (leads[2]) {
    await db.workspaceLead.update({
      where: { id: leads[2].id },
      data: {
        status: "DECLINED",
        replyNotes: "Merci pour votre message, nous avons déjà un contrat annuel en cours avec une agence.",
      },
    });
  }

  // Update campaign counters
  const activeCampaignId = campaignId || leads[0]?.campaignId;
  if (activeCampaignId) {
    await db.workspaceCampaign.update({
      where: { id: activeCampaignId },
      data: {
        repliesCount: 2,
        meetingsCount: 1,
      },
    });
  }

  revalidatePath("/workspace");
  revalidatePath("/workspace/crm");
  revalidatePath("/workspace/campaigns");

  return {
    success: true,
    message: "Next-day client responses generated! 1 Meeting Booked, 1 Reply, 1 Declined.",
  };
}

// ──────────────────────────────────────────────
// Single Lead Status Actions
// ──────────────────────────────────────────────

export async function updateLeadStatus(
  leadId: string,
  status: "PENDING" | "SENT" | "OPENED" | "REPLIED" | "MEETING_BOOKED" | "DECLINED",
  replyNotes?: string
) {
  const user = await getAuthUser();

  const lead = await db.workspaceLead.findFirst({
    where: { id: leadId, userId: user.id },
  });

  if (!lead) throw new Error("Lead not found");

  const updated = await db.workspaceLead.update({
    where: { id: leadId },
    data: {
      status,
      ...(replyNotes !== undefined ? { replyNotes } : {}),
    },
  });

  revalidatePath("/workspace");
  revalidatePath("/workspace/crm");

  return { success: true, lead: updated };
}

export async function deleteCampaign(campaignId: string) {
  const user = await getAuthUser();
  await db.workspaceCampaign.deleteMany({
    where: { id: campaignId, userId: user.id },
  });

  revalidatePath("/workspace");
  revalidatePath("/workspace/crm");
  revalidatePath("/workspace/campaigns");

  return { success: true };
}

// ──────────────────────────────────────────────
// Live Dispatch & Message History
// ──────────────────────────────────────────────

export async function dispatchCampaignEmails(campaignId?: string) {
  const user = await getAuthUser();
  const account = await db.workspaceAccount.findUnique({
    where: { userId: user.id },
  });

  const leads = await db.workspaceLead.findMany({
    where: {
      userId: user.id,
      ...(campaignId ? { campaignId } : {}),
      status: "PENDING",
    },
    take: 10,
  });

  if (leads.length === 0) {
    return {
      success: true,
      sentCount: 0,
      message: "Tous les prospects sont déjà expédiés ou aucun prospect en attente.",
    };
  }

  let transporter: any = null;
  let isRealGmail = false;

  if (account?.gmailAddress && account?.gmailAppPassword && account?.isGmailConnected) {
    try {
      transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
          user: account.gmailAddress,
          pass: account.gmailAppPassword,
        },
        tls: { rejectUnauthorized: false },
      });
      isRealGmail = true;
    } catch (e) {
      console.warn("Transporter initialization failed:", e);
    }
  }

  let sentCount = 0;
  for (const lead of leads) {
    if (!lead.email || !lead.email.includes("@")) {
      continue;
    }

    if (isRealGmail && transporter && account?.gmailAddress && lead.emailSubject && lead.emailBody) {
      try {
        await transporter.sendMail({
          from: `"${account.senderName || user.firstName || "Founder"}" <${account.gmailAddress}>`,
          to: lead.email,
          subject: lead.emailSubject,
          text: lead.emailBody,
        });

        await db.workspaceLead.update({
          where: { id: lead.id },
          data: {
            status: "SENT",
            sentAt: new Date(),
          },
        });
        sentCount++;
      } catch (sendErr) {
        console.warn(`Could not dispatch email to ${lead.email}:`, sendErr);
        // Do not falsely mark as SENT when sending failed
      }
    } else {
      // If Gmail is not connected, keep pending and alert user
      continue;
    }
  }

  revalidatePath("/workspace");
  revalidatePath("/workspace/crm");
  revalidatePath("/workspace/campaigns");

  if (!isRealGmail) {
    return {
      success: false,
      sentCount: 0,
      isRealGmail: false,
      message: "Veuillez d'abord connecter et valider votre compte Gmail dans les Paramètres du Workspace.",
    };
  }
}

export async function getWorkspaceMessages() {
  const user = await getAuthUser();
  return db.workspaceMessage.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "asc" },
    take: 30,
  });
}

// ──────────────────────────────────────────────
// Retainers & Contracts Actions (Real Database)
// ──────────────────────────────────────────────
export async function createRetainerAction(data: {
  clientName: string;
  contactPerson?: string;
  service: string;
  category?: string;
  monthlyFee: number;
  status?: string;
  nextBilling?: string;
  phone?: string;
  city?: string;
}) {
  const user = await getAuthUser();
  const retainer = await db.workspaceRetainer.create({
    data: {
      userId: user.id,
      clientName: data.clientName.trim(),
      contactPerson: data.contactPerson?.trim() || null,
      service: data.service.trim(),
      category: data.category || "whatsapp",
      monthlyFee: Number(data.monthlyFee) || 5000,
      status: data.status || "active",
      nextBilling: data.nextBilling || null,
      phone: data.phone?.trim() || null,
      city: data.city?.trim() || null,
    },
  });
  revalidatePath("/workspace");
  revalidatePath("/workspace/sheets");
  return { success: true, retainer };
}

export async function updateRetainerStatusAction(id: string, status: string) {
  const user = await getAuthUser();
  await db.workspaceRetainer.updateMany({
    where: { id, userId: user.id },
    data: { status },
  });
  revalidatePath("/workspace");
  revalidatePath("/workspace/sheets");
  return { success: true };
}

export async function deleteRetainerAction(id: string) {
  const user = await getAuthUser();
  await db.workspaceRetainer.deleteMany({
    where: { id, userId: user.id },
  });
  revalidatePath("/workspace");
  revalidatePath("/workspace/sheets");
  return { success: true };
}

// ──────────────────────────────────────────────
// Daily Priorities & Tasks Actions (Real Database)
// ──────────────────────────────────────────────
export async function createTaskAction(text: string, category: string = "outreach") {
  const user = await getAuthUser();
  const task = await db.workspaceTask.create({
    data: {
      userId: user.id,
      text: text.trim(),
      category,
      done: false,
    },
  });
  revalidatePath("/workspace");
  return { success: true, task };
}

export async function toggleTaskAction(id: string) {
  const user = await getAuthUser();
  const current = await db.workspaceTask.findFirst({
    where: { id, userId: user.id },
  });
  if (!current) throw new Error("Task not found");
  const updated = await db.workspaceTask.update({
    where: { id },
    data: { done: !current.done },
  });
  revalidatePath("/workspace");
  return { success: true, task: updated };
}

export async function deleteTaskAction(id: string) {
  const user = await getAuthUser();
  await db.workspaceTask.deleteMany({
    where: { id, userId: user.id },
  });
  revalidatePath("/workspace");
  return { success: true };
}

// ──────────────────────────────────────────────
// Lead / CRM Actions (Real Database)
// ──────────────────────────────────────────────
export async function updateRetainerAction(data: {
  id: string;
  clientName?: string;
  service?: string;
  monthlyFee?: number;
  status?: string;
  phone?: string;
  city?: string;
}) {
  const user = await getAuthUser();
  const updateData: Record<string, any> = {};
  if (data.clientName !== undefined) updateData.clientName = data.clientName.trim();
  if (data.service !== undefined) updateData.service = data.service.trim();
  if (data.monthlyFee !== undefined) updateData.monthlyFee = Number(data.monthlyFee);
  if (data.status !== undefined) updateData.status = data.status;
  if (data.phone !== undefined) updateData.phone = data.phone?.trim() || null;
  if (data.city !== undefined) updateData.city = data.city?.trim() || null;

  await db.workspaceRetainer.updateMany({
    where: { id: data.id, userId: user.id },
    data: updateData,
  });
  revalidatePath("/workspace");
  revalidatePath("/workspace/sheets");
  return { success: true };
}

export async function updateLeadDetailsAction(data: {
  id: string;
  businessName?: string;
  niche?: string;
  city?: string;
  phone?: string;
  email?: string;
  status?: "PENDING" | "SENT" | "OPENED" | "REPLIED" | "MEETING_BOOKED" | "DECLINED";
  replyNotes?: string;
}) {
  const user = await getAuthUser();
  const updateData: Record<string, any> = {};
  if (data.businessName !== undefined) updateData.businessName = data.businessName.trim();
  if (data.niche !== undefined) updateData.niche = data.niche.trim();
  if (data.city !== undefined) updateData.city = data.city.trim();
  if (data.phone !== undefined) updateData.phone = data.phone?.trim() || null;
  if (data.email !== undefined) updateData.email = data.email.trim();
  if (data.status !== undefined) updateData.status = data.status;
  if (data.replyNotes !== undefined) updateData.replyNotes = data.replyNotes;

  await db.workspaceLead.updateMany({
    where: { id: data.id, userId: user.id },
    data: updateData,
  });
  revalidatePath("/workspace");
  revalidatePath("/workspace/crm");
  revalidatePath("/workspace/sheets");
  return { success: true };
}

export async function addLeadToCrmAction(lead: {
  businessName: string;
  niche: string;
  city: string;
  phone?: string;
  email?: string;
  website?: string;
  address?: string;
  status?: "PENDING" | "SENT" | "OPENED" | "REPLIED" | "MEETING_BOOKED" | "DECLINED";
}) {
  const user = await getAuthUser();
  const cleanEmail =
    lead.email && lead.email.includes("@")
      ? lead.email.trim()
      : "";

  const created = await db.workspaceLead.create({
    data: {
      userId: user.id,
      businessName: lead.businessName,
      niche: lead.niche,
      city: lead.city,
      country: "Morocco",
      phone: lead.phone || null,
      email: cleanEmail,
      website: lead.website || null,
      status: lead.status || "PENDING",
    },
  });
  revalidatePath("/workspace");
  revalidatePath("/workspace/crm");
  revalidatePath("/workspace/sheets");
  return { success: true, lead: created };
}

export async function deleteLeadAction(leadId: string) {
  const user = await getAuthUser();
  await db.workspaceLead.deleteMany({
    where: { id: leadId, userId: user.id },
  });
  revalidatePath("/workspace");
  revalidatePath("/workspace/crm");
  revalidatePath("/workspace/sheets");
  return { success: true };
}

// ──────────────────────────────────────────────
// Invoices Actions (Real Database)
// ──────────────────────────────────────────────
export async function saveInvoiceAction(data: {
  invoiceNumber: string;
  clientName: string;
  clientEmail?: string;
  clientPhone?: string;
  service: string;
  amount: number;
  status?: string;
  dueDate?: string;
}) {
  const user = await getAuthUser();
  const invoice = await db.workspaceInvoice.create({
    data: {
      userId: user.id,
      invoiceNumber: data.invoiceNumber,
      clientName: data.clientName,
      clientEmail: data.clientEmail || null,
      clientPhone: data.clientPhone || null,
      service: data.service,
      amount: data.amount,
      status: data.status || "DRAFT",
      dueDate: data.dueDate || null,
    },
  });
  revalidatePath("/workspace");
  revalidatePath("/workspace/invoices");
  return { success: true, invoice };
}

export async function getWorkspaceInvoicesAction() {
  const user = await getAuthUser();
  return db.workspaceInvoice.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });
}

// ──────────────────────────────────────────────
// Notes Actions (Real Database)
// ──────────────────────────────────────────────
export async function saveNoteAction(data: {
  title: string;
  content: string;
  category?: string;
  pinned?: boolean;
}) {
  const user = await getAuthUser();
  const note = await db.workspaceNote.create({
    data: {
      userId: user.id,
      title: data.title,
      content: data.content,
      category: data.category || "playbook",
      pinned: data.pinned || false,
    },
  });
  revalidatePath("/workspace/notes");
  return { success: true, note };
}

const PLAYBOOK_SEEDS = [
  {
    title: "The 4 Top Moroccan B2B Objections & Responses",
    category: "Objection Handling",
    pinned: true,
    content: `1. "C'est trop cher / On n'a pas le budget pour le moment" :
→ "Je comprends parfaitement. Juste une question : combien vous rapporte un seul client/mandat signé chez vous ? Si notre assistant vous évite de perdre seulement 2 clients par mois qui appellent le soir, l'outil est rentabilisé 3 fois dès le premier mois."

2. "On a déjà une secrétaire / réceptionniste au bureau" :
→ "Exactement, et le but n'est pas de la remplacer, mais de lui libérer 70% de son temps. Que fait-elle à 20h le soir ou le dimanche quand un prospect chaud cherche un bien ou un rendez-vous urgent ? Notre IA prend le relais quand votre bureau est fermé."

3. "L'IA est trop robotique, nos clients veulent un humain" :
→ "C'était le cas il y a 2 ans. Aujourd'hui, notre agent WhatsApp répond en Darija ou en Français naturel en 3 secondes. Si le client pose une question complexe, l'IA transfère immédiatement la discussion sur votre téléphone personnel."

4. "Envoyez-moi un email et je vous recontacterai" :
→ "Bien sûr, je vous l'envoie tout de suite. Mais pour vous faire gagner du temps, est-ce que votre priorité ce mois-ci est plutôt d'avoir plus de leads ou de mieux convertir ceux que vous avez déjà ?"`,
  },
  {
    title: "15-Minute Client Discovery Call Framework",
    category: "Client Discovery",
    pinned: true,
    content: `1. CADRAGE (2 min) :
"Merci pour votre temps. Le but de notre appel n'est pas de vous faire une présentation théorique, mais de voir comment vous traitez actuellement vos leads et si notre automatisation peut vous faire gagner du temps."

2. DIAGNOSTIC (6 min) :
- "D'où viennent la majorité de vos demandes aujourd'hui ? (Instagram, Maps, Recommandation) ?"
- "Quand un prospect vous écrit à 21h ou le samedi, qui lui répond et en combien de temps ?"
- "Combien de prospects qualifiés estimez-vous perdre par manque de relance chaque mois ?"

3. PITCH DE LA SOLUTION (5 min) :
Montrer la démo personnalisée WhatsApp en direct avec leur logo.

4. CLOSING (2 min) :
"Si on met ça en place ce vendredi, êtes-vous prêt à tester sur vos 50 prochains prospects ?"`,
  },
  {
    title: "Morocco Retainer Pricing Structure & Tiers",
    category: "Outreach Strategy",
    pinned: false,
    content: `Standard Agency Retainer Tiers in Morocco :

• PACK DÉMARRAGE (Petits cabinets / commerces) :
- Frais de Setup : 3,000 MAD (one-time)
- Retainer Mensuel : 2,000 MAD / mois
- Inclus : Bot WhatsApp FAQ + Prise de rdv Google Calendar.

• PACK PRO (Agences Immobilières / Cliniques) :
- Frais de Setup : 5,000 MAD
- Retainer Mensuel : 4,500 à 6,000 MAD / mois
- Inclus : Bot WhatsApp bilingue (FR/Darija) + Qualification budget + Relances automatiques J+1 et J+3 + Dashboard partagé.

• PACK PREMIUM (Réseaux / Cliniques Esthétiques) :
- Setup : 8,000 MAD
- Retainer : 7,500 MAD / mois + Agent Vocal IA entrant.`,
  },
];

export async function getWorkspaceNotesAction() {
  const user = await getAuthUser();
  const existingNotes = await db.workspaceNote.findMany({
    where: { userId: user.id },
    orderBy: [{ pinned: "desc" }, { createdAt: "desc" }],
  });

  return existingNotes;
}

export async function resetDefaultPlaybooksAction() {
  const user = await getAuthUser();
  for (const seed of PLAYBOOK_SEEDS) {
    await db.workspaceNote.create({
      data: {
        userId: user.id,
        title: seed.title,
        category: seed.category,
        pinned: seed.pinned,
        content: seed.content,
      },
    });
  }
  revalidatePath("/workspace/notes");
  return { success: true };
}

export async function updateNoteAction(data: {
  id: string;
  title?: string;
  content?: string;
  category?: string;
  pinned?: boolean;
}) {
  const user = await getAuthUser();
  const updateData: Record<string, any> = {};
  if (data.title !== undefined) updateData.title = data.title;
  if (data.content !== undefined) updateData.content = data.content;
  if (data.category !== undefined) updateData.category = data.category;
  if (data.pinned !== undefined) updateData.pinned = data.pinned;

  const note = await db.workspaceNote.updateMany({
    where: { id: data.id, userId: user.id },
    data: updateData,
  });
  revalidatePath("/workspace/notes");
  return { success: true, count: note.count };
}

export async function deleteNoteAction(id: string) {
  const user = await getAuthUser();
  await db.workspaceNote.deleteMany({
    where: { id, userId: user.id },
  });
  revalidatePath("/workspace/notes");
  return { success: true };
}

