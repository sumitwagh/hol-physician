// Realistic HOL platform mock data — operationally plausible, not lorem.

export interface Patient {
  id: string;
  mrn: string;
  name: string;
  age: number;
  sex: "M" | "F";
  initials: string;
  practice: string;
  physician: string;
  enrolledAt: string;
  program: "Metabolic Reset" | "Longevity Core" | "Hormone Optimization" | "Athletic Performance";
  riskScore: number; // 0-100
  riskTier: "Low" | "Moderate" | "Elevated" | "High";
  hba1c: number;
  ldl: number;
  hdl: number;
  vo2max: number;
  bodyFatPct: number;
  restingHr: number;
  sleepScore: number;
  adherence: number;
  lastVisit: string;
  nextVisit: string;
  alerts: number;
  flags: string[];
  vitals: {
    hr: number;
    spo2: number;
    bp: string;
    tempF: number;
    weightLb: number;
    respRate: number;
  };
}


const FIRSTS_M = ["James", "Robert", "Michael", "David", "Daniel", "Christopher", "Brian", "Kevin", "Jason", "Andrew", "Ethan", "Marcus", "Jonathan", "Samuel", "Tyler"];
const FIRSTS_F = ["Sarah", "Jennifer", "Emily", "Jessica", "Ashley", "Amanda", "Stephanie", "Nicole", "Rachel", "Olivia", "Sophia", "Isabella", "Megan", "Hannah", "Lauren"];
const LASTS = ["Patterson", "Whitaker", "Donnelly", "Castellanos", "Beaumont", "Okonkwo", "Lindqvist", "Tanaka", "Ramaswamy", "Fitzgerald", "Schroeder", "Bellingham", "Marquez", "Hollister", "Aronson", "Petrov", "Nakashima", "Kowalski"];

function seedRand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export const PRACTICES = [
  "Pacific Coast Concierge Medicine",
  "Cascade Direct Primary Care",
  "Beacon Hill Longevity Clinic",
  "Sonoran Optimal Health",
  "Lakeshore Executive Health",
];

export const PHYSICIANS = [
  { id: "ph_001", name: "Dr. Marcus Whitfield", practice: PRACTICES[0], specialty: "Internal Medicine", patients: 84, status: "Active" },
  { id: "ph_002", name: "Dr. Priya Ramaswamy", practice: PRACTICES[0], specialty: "Endocrinology", patients: 62, status: "Active" },
  { id: "ph_003", name: "Dr. Elliot Beaumont", practice: PRACTICES[1], specialty: "Family Medicine", patients: 71, status: "Active" },
  { id: "ph_004", name: "Dr. Sana Okonkwo", practice: PRACTICES[2], specialty: "Sports Medicine", patients: 48, status: "Active" },
  { id: "ph_005", name: "Dr. Theodore Lindqvist", practice: PRACTICES[3], specialty: "Cardiology", patients: 55, status: "Active" },
  { id: "ph_006", name: "Dr. Hana Tanaka", practice: PRACTICES[4], specialty: "Internal Medicine", patients: 39, status: "Onboarding" },
];

function genPatients(): Patient[] {
  const rng = seedRand(42);
  const programs: Patient["program"][] = ["Metabolic Reset", "Longevity Core", "Hormone Optimization", "Athletic Performance"];
  const out: Patient[] = [];
  for (let i = 0; i < 38; i++) {
    const sex: "M" | "F" = rng() > 0.5 ? "M" : "F";
    const first = (sex === "M" ? FIRSTS_M : FIRSTS_F)[Math.floor(rng() * 15)];
    const lastName = LASTS[Math.floor(rng() * LASTS.length)];
    const name = `${first} ${lastName}`;
    const risk = Math.floor(rng() * 100);
    const tier: Patient["riskTier"] = risk < 25 ? "Low" : risk < 55 ? "Moderate" : risk < 78 ? "Elevated" : "High";
    const phy = PHYSICIANS[Math.floor(rng() * PHYSICIANS.length)];
    const enrolledMonthsAgo = Math.floor(rng() * 22) + 1;
    const enrolled = new Date(2026, 5 - enrolledMonthsAgo, Math.floor(rng() * 28) + 1);
    const lastDays = Math.floor(rng() * 40);
    const nextDays = Math.floor(rng() * 60) + 3;
    const lastVisitDate = new Date(2026, 5, 26 - lastDays);
    const next = new Date(2026, 5, 26 + nextDays);
    const flags: string[] = [];
    if (risk > 70) flags.push("AI flag: trending hyperglycemia");
    if (rng() > 0.7) flags.push("Lab overdue");
    if (rng() > 0.85) flags.push("Wearable disconnected");
    out.push({
      id: `pt_${String(1000 + i)}`,
      mrn: `HOL-${String(204500 + i * 3)}`,
      name,
      age: 28 + Math.floor(rng() * 45),
      sex,
      initials: `${first[0]}${lastName[0]}`,
      practice: phy.practice,
      physician: phy.name,
      enrolledAt: enrolled.toISOString().slice(0, 10),
      program: programs[Math.floor(rng() * 4)],
      riskScore: risk,
      riskTier: tier,
      hba1c: +(4.8 + rng() * 3.2).toFixed(1),
      ldl: 70 + Math.floor(rng() * 110),
      hdl: 32 + Math.floor(rng() * 45),
      vo2max: +(28 + rng() * 28).toFixed(1),
      bodyFatPct: +(12 + rng() * 28).toFixed(1),
      restingHr: 48 + Math.floor(rng() * 32),
      sleepScore: 52 + Math.floor(rng() * 45),
      adherence: 55 + Math.floor(rng() * 45),
      lastVisit: lastVisitDate.toISOString().slice(0, 10),
      nextVisit: next.toISOString().slice(0, 10),
      alerts: Math.floor(rng() * 4),
      flags,
      vitals: {
        hr: 58 + Math.floor(rng() * 60),
        spo2: 92 + Math.floor(rng() * 8),
        bp: `${100 + Math.floor(rng() * 50)}/${65 + Math.floor(rng() * 25)}`,
        tempF: +(97 + rng() * 4).toFixed(1),
        weightLb: 120 + Math.floor(rng() * 110),
        respRate: 12 + Math.floor(rng() * 10),
      },
    });

  }
  return out;
}

export const PATIENTS = genPatients();

export const APPOINTMENTS = [
  { id: "ap_4421", patient: "Ethan Patterson", physician: "Dr. Marcus Whitfield", type: "Quarterly Optimization Review", time: "2026-06-26T09:00", duration: 45, mode: "In-person", status: "Confirmed" },
  { id: "ap_4422", patient: "Sophia Bellingham", physician: "Dr. Priya Ramaswamy", type: "Hormone Panel Review", time: "2026-06-26T09:45", duration: 30, mode: "Telehealth", status: "Confirmed" },
  { id: "ap_4423", patient: "Marcus Donnelly", physician: "Dr. Marcus Whitfield", type: "DEXA Result Walkthrough", time: "2026-06-26T10:30", duration: 30, mode: "Telehealth", status: "Confirmed" },
  { id: "ap_4424", patient: "Isabella Castellanos", physician: "Dr. Marcus Whitfield", type: "New Patient Intake", time: "2026-06-26T11:15", duration: 60, mode: "In-person", status: "Confirmed" },
  { id: "ap_4425", patient: "Jonathan Lindqvist", physician: "Dr. Marcus Whitfield", type: "Lab Follow-up", time: "2026-06-26T13:30", duration: 30, mode: "Telehealth", status: "Pending" },
  { id: "ap_4426", patient: "Olivia Aronson", physician: "Dr. Marcus Whitfield", type: "Coaching Sync", time: "2026-06-26T14:15", duration: 30, mode: "Telehealth", status: "Confirmed" },
  { id: "ap_4427", patient: "Tyler Fitzgerald", physician: "Dr. Marcus Whitfield", type: "Annual Comprehensive", time: "2026-06-26T15:00", duration: 90, mode: "In-person", status: "Confirmed" },
  { id: "ap_4428", patient: "Megan Schroeder", physician: "Dr. Marcus Whitfield", type: "Sleep Study Review", time: "2026-06-27T08:30", duration: 45, mode: "Telehealth", status: "Confirmed" },
];

export const LAB_ORDERS = [
  { id: "lab_8821", patient: "Ethan Patterson", panel: "Comprehensive Metabolic + Lipid + HbA1c", lab: "Quest Diagnostics", ordered: "2026-06-24", status: "Resulted", flagged: 2 },
  { id: "lab_8822", patient: "Sophia Bellingham", panel: "Full Hormone Panel (M)", lab: "LabCorp", ordered: "2026-06-23", status: "Resulted", flagged: 0 },
  { id: "lab_8823", patient: "Marcus Donnelly", panel: "DEXA Body Composition", lab: "BodySpec Mobile", ordered: "2026-06-22", status: "Resulted", flagged: 0 },
  { id: "lab_8824", patient: "Hannah Marquez", panel: "ApoB + Lp(a) + hsCRP", lab: "Quest Diagnostics", ordered: "2026-06-25", status: "In Lab", flagged: 0 },
  { id: "lab_8825", patient: "Andrew Hollister", panel: "Continuous Glucose Monitor (14d)", lab: "Dexcom G7", ordered: "2026-06-18", status: "Streaming", flagged: 1 },
  { id: "lab_8826", patient: "Rachel Petrov", panel: "Thyroid Panel + Cortisol AM", lab: "LabCorp", ordered: "2026-06-25", status: "Drawn", flagged: 0 },
  { id: "lab_8827", patient: "Brian Nakashima", panel: "Comprehensive Metabolic + Lipid", lab: "Quest Diagnostics", ordered: "2026-06-24", status: "Resulted", flagged: 3 },
  { id: "lab_8828", patient: "Stephanie Kowalski", panel: "Omega-3 Index + Micronutrients", lab: "OmegaQuant", ordered: "2026-06-20", status: "Resulted", flagged: 0 },
];

export const MESSAGES = [
  { id: "m1", from: "Ethan Patterson", subject: "Question about morning glucose readings", preview: "My CGM has been showing 110-125 on waking even though…", time: "12 min ago", unread: true, priority: "Normal" },
  { id: "m2", from: "Sophia Bellingham", subject: "Testosterone results review", preview: "Thanks for the walkthrough yesterday — quick question on the…", time: "1 hr ago", unread: true, priority: "Normal" },
  { id: "m3", from: "AI Care Triage", subject: "Elevated resting HR pattern — Brian Nakashima", preview: "7-day rolling avg increased from 58 to 71 bpm. Possible…", time: "2 hr ago", unread: true, priority: "High" },
  { id: "m4", from: "Coach Renee Vasquez", subject: "Adherence drop — Olivia Aronson", preview: "Logged nutrition entries are down 40% this week. Suggest…", time: "4 hr ago", unread: false, priority: "Normal" },
  { id: "m5", from: "Quest Diagnostics", subject: "Critical value: LDL 218 — Jonathan Lindqvist", preview: "Specimen ID Q-44821-26. Critical lipid value flagged for…", time: "Yesterday", unread: false, priority: "Critical" },
  { id: "m6", from: "Isabella Castellanos", subject: "Sleep tracker not syncing", preview: "My Oura ring stopped syncing three days ago. I've tried…", time: "Yesterday", unread: false, priority: "Normal" },
];

export const ACTIVITY = [
  { id: "a1", actor: "Dr. Marcus Whitfield", action: "signed AI optimization report", target: "Ethan Patterson", time: "08:42" },
  { id: "a2", actor: "AI Engine v3.4", action: "generated digest", target: "Sophia Bellingham", time: "08:38" },
  { id: "a3", actor: "Quest Diagnostics", action: "delivered results", target: "Lab order #8821", time: "08:15" },
  { id: "a4", actor: "Coach Renee Vasquez", action: "logged coaching note", target: "Marcus Donnelly", time: "07:58" },
  { id: "a5", actor: "System", action: "ingested wearable data", target: "1,284 records", time: "07:30" },
  { id: "a6", actor: "Dr. Priya Ramaswamy", action: "approved care plan", target: "Hannah Marquez", time: "07:22" },
];

// Trend data
export const ENROLLMENT_TREND = [
  { month: "Jan", patients: 184, target: 200 },
  { month: "Feb", patients: 212, target: 220 },
  { month: "Mar", patients: 248, target: 240 },
  { month: "Apr", patients: 281, target: 270 },
  { month: "May", patients: 318, target: 300 },
  { month: "Jun", patients: 359, target: 330 },
];

export const REVENUE_TREND = [
  { month: "Jan", mrr: 142_400, expansion: 18_200 },
  { month: "Feb", mrr: 161_800, expansion: 22_100 },
  { month: "Mar", mrr: 188_300, expansion: 28_900 },
  { month: "Apr", mrr: 214_700, expansion: 31_400 },
  { month: "May", mrr: 242_100, expansion: 36_800 },
  { month: "Jun", mrr: 274_600, expansion: 41_200 },
];

export const RISK_DISTRIBUTION = [
  { tier: "Low", value: 142, color: "var(--success)" },
  { tier: "Moderate", value: 118, color: "var(--info)" },
  { tier: "Elevated", value: 67, color: "var(--warning)" },
  { tier: "High", value: 32, color: "var(--destructive)" },
];

export const PATIENT_VITALS_30D = Array.from({ length: 30 }, (_, i) => ({
  day: `D${i + 1}`,
  glucose: 88 + Math.round(Math.sin(i / 3) * 14 + Math.random() * 8),
  hrv: 52 + Math.round(Math.cos(i / 4) * 11 + Math.random() * 6),
  sleep: 6.4 + +(Math.sin(i / 5) * 1.1 + Math.random() * 0.6).toFixed(1),
}));

export const NOTIFICATIONS = [
  { id: "n1", title: "Critical lab value flagged", body: "LDL 218 mg/dL — Jonathan Lindqvist", time: "5m", type: "critical" as const },
  { id: "n2", title: "AI digest ready for review", body: "3 patient reports awaiting physician sign-off", time: "22m", type: "info" as const },
  { id: "n3", title: "Appointment confirmed", body: "Tyler Fitzgerald — 3:00 PM today", time: "1h", type: "success" as const },
  { id: "n4", title: "Wearable sync issue", body: "Isabella Castellanos — Oura disconnected 3d", time: "2h", type: "warning" as const },
];

// ==== AI Review Queue ====
export type ReviewStatus = "Pending" | "Approved" | "Rejected" | "Needs Revision" | "Urgent";
export type ReviewPriority = "Routine" | "High" | "Urgent";
export interface ReviewItem {
  id: string;
  patient: string;
  patientId: string;
  reportType: string;
  priority: ReviewPriority;
  status: ReviewStatus;
  riskCategory: "Cardiometabolic" | "Hormonal" | "Sleep" | "Body Composition" | "Cognitive" | "Inflammatory";
  aiConfidence: number;
  generatedAt: string;
  assigned: string;
  eta: number; // minutes
  summary: string;
}

export const REVIEW_QUEUE: ReviewItem[] = [
  { id: "rev_9821", patient: "Ethan Patterson", patientId: "pt_1000", reportType: "Quarterly Optimization", priority: "Urgent", status: "Urgent", riskCategory: "Cardiometabolic", aiConfidence: 0.94, generatedAt: "2026-07-06 07:41", assigned: "Dr. Marcus Whitfield", eta: 3, summary: "ApoB trending upward across 3 cycles; suggest tightened lipid protocol." },
  { id: "rev_9820", patient: "Sophia Bellingham", patientId: "pt_1004", reportType: "Hormone Panel Review", priority: "High", status: "Pending", riskCategory: "Hormonal", aiConfidence: 0.91, generatedAt: "2026-07-06 07:12", assigned: "Dr. Marcus Whitfield", eta: 2, summary: "Free T dropped 18% vs Q1; DHEA-S below optimization range." },
  { id: "rev_9819", patient: "Marcus Donnelly", patientId: "pt_1007", reportType: "Body Composition Trend", priority: "Routine", status: "Pending", riskCategory: "Body Composition", aiConfidence: 0.97, generatedAt: "2026-07-06 06:58", assigned: "Dr. Marcus Whitfield", eta: 1, summary: "Lean mass +2.1 lb, visceral fat -0.4 lb. Continue current protocol." },
  { id: "rev_9818", patient: "Hannah Marquez", patientId: "pt_1011", reportType: "Cardiometabolic Risk", priority: "High", status: "Needs Revision", riskCategory: "Cardiometabolic", aiConfidence: 0.83, generatedAt: "2026-07-05 22:14", assigned: "Dr. Marcus Whitfield", eta: 4, summary: "hsCRP elevated with borderline HbA1c; recommend micronutrient panel." },
  { id: "rev_9817", patient: "Andrew Hollister", patientId: "pt_1014", reportType: "CGM Pattern Analysis", priority: "Routine", status: "Approved", riskCategory: "Cardiometabolic", aiConfidence: 0.92, generatedAt: "2026-07-05 18:41", assigned: "Dr. Marcus Whitfield", eta: 2, summary: "Post-prandial spikes tempered; time-in-range 88%." },
  { id: "rev_9816", patient: "Rachel Petrov", patientId: "pt_1016", reportType: "Sleep + Recovery Review", priority: "Routine", status: "Approved", riskCategory: "Sleep", aiConfidence: 0.89, generatedAt: "2026-07-05 15:22", assigned: "Dr. Marcus Whitfield", eta: 2, summary: "REM improved to 22%; HRV baseline +12 ms." },
  { id: "rev_9815", patient: "Brian Nakashima", patientId: "pt_1019", reportType: "Inflammatory Markers", priority: "High", status: "Pending", riskCategory: "Inflammatory", aiConfidence: 0.86, generatedAt: "2026-07-05 12:04", assigned: "Dr. Marcus Whitfield", eta: 3, summary: "Homocysteine + hsCRP jointly elevated; possible dietary trigger." },
  { id: "rev_9814", patient: "Olivia Aronson", patientId: "pt_1022", reportType: "Cognitive & Mental Health", priority: "Routine", status: "Rejected", riskCategory: "Cognitive", aiConfidence: 0.71, generatedAt: "2026-07-05 09:18", assigned: "Dr. Marcus Whitfield", eta: 4, summary: "Sleep-adjusted cognitive score flat; insufficient signal for change." },
];

// ==== AI Copilot suggestions (per patient) ====
export const COPILOT_SUGGESTIONS = [
  {
    id: "sug_1",
    title: "Tighten lipid protocol",
    rationale: "ApoB rose from 82 → 108 mg/dL over 3 cycles despite adherence to current statin dose.",
    protocolSource: "HOL Lipid Optimization Protocol v4.2",
    biomarkers: ["ApoB", "LDL-C", "Lp(a)", "hsCRP"],
    confidence: 0.92,
    tag: "Consider",
  },
  {
    id: "sug_2",
    title: "Order micronutrient panel",
    rationale: "Chronic fatigue reports + trending low ferritin (48 ng/mL) suggest nutrient screening.",
    protocolSource: "HOL Fatigue Workup Protocol v2.1",
    biomarkers: ["Ferritin", "B12", "Vitamin D", "Magnesium"],
    confidence: 0.87,
    tag: "Suggested",
  },
  {
    id: "sug_3",
    title: "Escalate sleep coaching",
    rationale: "REM latency > 90 min for 14 consecutive nights; wearable HRV baseline trending down.",
    protocolSource: "HOL Sleep Recovery Protocol v3.0",
    biomarkers: ["HRV", "REM %", "Resting HR"],
    confidence: 0.81,
    tag: "Potential",
  },
];

// ==== Alerts ====
export type AlertSeverity = "Critical" | "High" | "Moderate" | "Info";
export const ALERTS = [
  { id: "al_1", severity: "Critical" as AlertSeverity, kind: "Biomarker", patient: "Jonathan Lindqvist", title: "Critical LDL value", detail: "LDL 218 mg/dL exceeds critical threshold (>190). Review required.", time: "5 min ago" },
  { id: "al_2", severity: "High" as AlertSeverity, kind: "Trend", patient: "Brian Nakashima", title: "Resting HR trend up", detail: "7-day rolling avg 58 → 71 bpm. Possible over-training or infection.", time: "42 min ago" },
  { id: "al_3", severity: "High" as AlertSeverity, kind: "Mental Health", patient: "Olivia Aronson", title: "PHQ-9 escalation", detail: "Self-report score moved from 6 → 12 (moderate). Recommend check-in.", time: "2 h ago" },
  { id: "al_4", severity: "Moderate" as AlertSeverity, kind: "Wearable", patient: "Isabella Castellanos", title: "Wearable offline", detail: "Oura ring has not synced for 3 days.", time: "3 h ago" },
  { id: "al_5", severity: "Moderate" as AlertSeverity, kind: "Intake", patient: "Tyler Fitzgerald", title: "Incomplete intake", detail: "Nutrition + sleep questionnaire 40% complete.", time: "6 h ago" },
  { id: "al_6", severity: "Info" as AlertSeverity, kind: "Lab", patient: "Hannah Marquez", title: "Lab specimen received", detail: "ApoB + Lp(a) + hsCRP received by lab; results in ~48 h.", time: "Yesterday" },
  { id: "al_7", severity: "Critical" as AlertSeverity, kind: "Medication", patient: "Rachel Petrov", title: "Potential interaction", detail: "Newly reported supplement (St. John's Wort) may interact with current SSRI.", time: "Yesterday" },
];

// ==== Coach collaboration ====
export const COACHES = [
  { id: "co_1", name: "Renee Vasquez", specialty: "Nutrition & Metabolic", patients: 24, avatar: "RV", status: "Online" },
  { id: "co_2", name: "Devon Kim", specialty: "Sleep & Recovery", patients: 18, avatar: "DK", status: "Online" },
  { id: "co_3", name: "Marisol Aguilar", specialty: "Strength & Movement", patients: 21, avatar: "MA", status: "In session" },
  { id: "co_4", name: "James Whitcombe", specialty: "Behavioral Health", patients: 15, avatar: "JW", status: "Offline" },
];

export const COACH_TASKS = [
  { id: "ct_1", coach: "Renee Vasquez", patient: "Ethan Patterson", task: "Weekly nutrition sync", due: "Today · 3:00 PM", status: "Scheduled" },
  { id: "ct_2", coach: "Devon Kim", patient: "Sophia Bellingham", task: "Sleep protocol handoff after physician review", due: "Today · 5:30 PM", status: "Awaiting review" },
  { id: "ct_3", coach: "Marisol Aguilar", patient: "Marcus Donnelly", task: "Program progression check-in", due: "Tomorrow · 9:00 AM", status: "Scheduled" },
  { id: "ct_4", coach: "James Whitcombe", patient: "Olivia Aronson", task: "PHQ-9 follow-up (escalated)", due: "Today · ASAP", status: "Escalated" },
  { id: "ct_5", coach: "Renee Vasquez", patient: "Hannah Marquez", task: "Anti-inflammatory nutrition plan", due: "Fri · 11:00 AM", status: "Scheduled" },
];

// ==== Protocol library ====
export const PROTOCOLS = [
  { id: "pr_1", name: "Lipid Optimization", version: "v4.2", owner: "Dr. Priya Ramaswamy", status: "Approved", effective: "2026-05-01", references: 14, category: "Cardiometabolic" },
  { id: "pr_2", name: "Hormone Optimization — Male", version: "v3.5", owner: "Dr. Marcus Whitfield", status: "Approved", effective: "2026-04-14", references: 22, category: "Hormonal" },
  { id: "pr_3", name: "Hormone Optimization — Female", version: "v3.1", owner: "Dr. Priya Ramaswamy", status: "Approved", effective: "2026-03-22", references: 19, category: "Hormonal" },
  { id: "pr_4", name: "Sleep Recovery", version: "v3.0", owner: "Dr. Sana Okonkwo", status: "Approved", effective: "2026-02-11", references: 11, category: "Sleep" },
  { id: "pr_5", name: "Continuous Glucose Response", version: "v2.4", owner: "Dr. Marcus Whitfield", status: "Approved", effective: "2026-01-28", references: 17, category: "Cardiometabolic" },
  { id: "pr_6", name: "Inflammatory Load Reduction", version: "v1.3", owner: "Dr. Theodore Lindqvist", status: "Under review", effective: "2026-06-19", references: 9, category: "Inflammatory" },
  { id: "pr_7", name: "Behavioral Health Escalation", version: "v2.0", owner: "Dr. Hana Tanaka", status: "Approved", effective: "2026-05-30", references: 8, category: "Cognitive" },
  { id: "pr_8", name: "Concierge Longevity Core", version: "v5.0", owner: "Dr. Marcus Whitfield", status: "Draft", effective: "2026-07-15", references: 26, category: "Longevity" },
];

// ==== Audit log ====
export const AUDIT_LOG = [
  { id: "au_1", ts: "2026-07-06 07:52", physician: "Dr. Marcus Whitfield", aiVersion: "3.4.2", reportVersion: "rev_9819", patient: "Marcus Donnelly", action: "Report approved", changes: "No edits", reason: "AI recommendation aligned with clinical judgment" },
  { id: "au_2", ts: "2026-07-06 07:44", physician: "Dr. Marcus Whitfield", aiVersion: "3.4.2", reportVersion: "rev_9817", patient: "Andrew Hollister", action: "Report approved with edits", changes: "Refined post-meal walk cadence from 15→20 min", reason: "Patient preference from last session" },
  { id: "au_3", ts: "2026-07-06 07:11", physician: "Dr. Marcus Whitfield", aiVersion: "3.4.2", reportVersion: "rev_9814", patient: "Olivia Aronson", action: "Report rejected", changes: "—", reason: "Insufficient signal; awaiting sleep-adjusted retest" },
  { id: "au_4", ts: "2026-07-05 21:02", physician: "Dr. Marcus Whitfield", aiVersion: "3.4.1", reportVersion: "rev_9811", patient: "Sophia Bellingham", action: "Sent to coach", changes: "Assigned Devon Kim (sleep)", reason: "Sleep intervention prior to hormonal escalation" },
  { id: "au_5", ts: "2026-07-05 16:38", physician: "Dr. Marcus Whitfield", aiVersion: "3.4.1", reportVersion: "rev_9808", patient: "Rachel Petrov", action: "Requested more info", changes: "Requested cortisol AM retest", reason: "Value 21.4 µg/dL borderline; validate before protocol change" },
];

// ==== Practice analytics extensions ====
export const REVIEW_TIME_TREND = [
  { day: "Mon", minutes: 2.4, target: 2.0 },
  { day: "Tue", minutes: 2.1, target: 2.0 },
  { day: "Wed", minutes: 1.9, target: 2.0 },
  { day: "Thu", minutes: 1.7, target: 2.0 },
  { day: "Fri", minutes: 1.8, target: 2.0 },
  { day: "Sat", minutes: 1.6, target: 2.0 },
  { day: "Sun", minutes: 1.5, target: 2.0 },
];

export const AI_ACCEPTANCE = [
  { week: "W22", accepted: 84, edited: 11, rejected: 5 },
  { week: "W23", accepted: 86, edited: 10, rejected: 4 },
  { week: "W24", accepted: 88, edited: 9, rejected: 3 },
  { week: "W25", accepted: 90, edited: 8, rejected: 2 },
  { week: "W26", accepted: 91, edited: 7, rejected: 2 },
  { week: "W27", accepted: 92, edited: 6, rejected: 2 },
];

// ==== Phase 0: Data Ingestion sources ====
export type IngestionStatus = "Connected" | "Syncing" | "Degraded" | "Disconnected" | "Manual";
export interface DataSource {
  id: string;
  name: string;
  category: "Lab" | "Imaging" | "Wearable" | "Mobile Health" | "Intake" | "Upload";
  status: IngestionStatus;
  lastSync: string;
  recordsToday: number;
  patientsCovered: number;
  method: "API" | "HL7/FHIR" | "SDK" | "Manual upload" | "SFTP";
  notes: string;
}
export const DATA_SOURCES: DataSource[] = [
  { id: "ds_quest", name: "Quest Diagnostics", category: "Lab", status: "Connected", lastSync: "2 min ago", recordsToday: 84, patientsCovered: 62, method: "HL7/FHIR", notes: "Lipid, CMP, hormone panels" },
  { id: "ds_labcorp", name: "LabCorp", category: "Lab", status: "Connected", lastSync: "8 min ago", recordsToday: 41, patientsCovered: 37, method: "HL7/FHIR", notes: "Micronutrient + thyroid" },
  { id: "ds_bodyspec", name: "BodySpec Mobile DEXA", category: "Imaging", status: "Connected", lastSync: "1 h ago", recordsToday: 6, patientsCovered: 6, method: "API", notes: "Body composition scans" },
  { id: "ds_omega", name: "OmegaQuant", category: "Lab", status: "Manual", lastSync: "Yesterday", recordsToday: 0, patientsCovered: 12, method: "Manual upload", notes: "Omega-3 index PDFs" },
  { id: "ds_apple", name: "Apple Health", category: "Mobile Health", status: "Connected", lastSync: "Streaming", recordsToday: 4218, patientsCovered: 71, method: "SDK", notes: "Activity, HR, sleep, workouts" },
  { id: "ds_android", name: "Android Health Connect", category: "Mobile Health", status: "Connected", lastSync: "Streaming", recordsToday: 1902, patientsCovered: 28, method: "SDK", notes: "Steps, HR, sleep, glucose" },
  { id: "ds_oura", name: "Oura Ring", category: "Wearable", status: "Degraded", lastSync: "3 d ago", recordsToday: 0, patientsCovered: 19, method: "API", notes: "3 patients with sync issues" },
  { id: "ds_whoop", name: "Whoop", category: "Wearable", status: "Connected", lastSync: "12 min ago", recordsToday: 604, patientsCovered: 22, method: "API", notes: "Recovery + strain" },
  { id: "ds_garmin", name: "Garmin Connect", category: "Wearable", status: "Connected", lastSync: "5 min ago", recordsToday: 812, patientsCovered: 18, method: "API", notes: "VO₂max, HRV" },
  { id: "ds_dexcom", name: "Dexcom G7 CGM", category: "Wearable", status: "Connected", lastSync: "Streaming", recordsToday: 3288, patientsCovered: 9, method: "API", notes: "5-min interval glucose" },
  { id: "ds_intake", name: "Patient Intake Forms", category: "Intake", status: "Connected", lastSync: "24 min ago", recordsToday: 3, patientsCovered: 3, method: "API", notes: "New-patient onboarding" },
  { id: "ds_historical", name: "Historical PDF Uploads", category: "Upload", status: "Manual", lastSync: "2 h ago", recordsToday: 7, patientsCovered: 5, method: "Manual upload", notes: "Legacy lab PDFs, OCR normalized" },
];

export const INGESTION_TIMELINE = [
  { id: "it_1", ts: "08:42", source: "Quest Diagnostics", patient: "Ethan Patterson", type: "Lab result", detail: "Lipid panel · 8 markers", status: "Normalized" },
  { id: "it_2", ts: "08:31", source: "Apple Health", patient: "Sophia Bellingham", type: "Wearable", detail: "Sleep session 7h 12m", status: "Ingested" },
  { id: "it_3", ts: "08:18", source: "Dexcom G7", patient: "Andrew Hollister", type: "CGM", detail: "288 glucose readings", status: "Streaming" },
  { id: "it_4", ts: "07:59", source: "BodySpec Mobile DEXA", patient: "Marcus Donnelly", type: "Imaging", detail: "Body composition scan", status: "Normalized" },
  { id: "it_5", ts: "07:41", source: "Historical PDF Uploads", patient: "Hannah Marquez", type: "Manual", detail: "2023 lipid panel · OCR", status: "Needs review" },
  { id: "it_6", ts: "07:22", source: "Patient Intake Forms", patient: "Tyler Fitzgerald", type: "Intake", detail: "Lifestyle questionnaire 100%", status: "Normalized" },
  { id: "it_7", ts: "07:08", source: "Oura Ring", patient: "Isabella Castellanos", type: "Wearable", detail: "Sync failed · offline 3 d", status: "Degraded" },
];

// ==== Phase 0: Usage metering & cost ====
export const AI_USAGE_TREND = [
  { day: "Mon", reports: 42, tokensK: 618, costUsd: 12.36 },
  { day: "Tue", reports: 38, tokensK: 552, costUsd: 11.04 },
  { day: "Wed", reports: 51, tokensK: 741, costUsd: 14.82 },
  { day: "Thu", reports: 47, tokensK: 682, costUsd: 13.64 },
  { day: "Fri", reports: 44, tokensK: 638, costUsd: 12.76 },
  { day: "Sat", reports: 21, tokensK: 302, costUsd: 6.04 },
  { day: "Sun", reports: 18, tokensK: 261, costUsd: 5.22 },
];

export const USAGE_KPIS = [
  { label: "Active patients", value: "84", delta: "+6 this week", tone: "success" as const },
  { label: "AI reports (7d)", value: "261", delta: "+12%", tone: "success" as const },
  { label: "Avg AI cost / report", value: "$0.29", delta: "-$0.03", tone: "success" as const },
  { label: "Physician time / report", value: "1.8 min", delta: "-0.2 min", tone: "success" as const },
  { label: "AI acceptance rate", value: "92%", delta: "+1 pt", tone: "success" as const },
  { label: "MTD AI spend", value: "$318.42", delta: "78% of budget", tone: "info" as const },
];

export const ADDON_UTILIZATION = [
  { name: "Continuous Glucose Monitor", enrolled: 9, cap: 15, revenueMtd: 4230 },
  { name: "DEXA Body Composition", enrolled: 22, cap: 40, revenueMtd: 3080 },
  { name: "Advanced Hormone Panel", enrolled: 14, cap: 25, revenueMtd: 5460 },
  { name: "Behavioral Health Coaching", enrolled: 11, cap: 20, revenueMtd: 3850 },
  { name: "Sleep Study (WatchPAT)", enrolled: 4, cap: 10, revenueMtd: 1600 },
];

export const COST_BREAKDOWN = [
  { bucket: "Report generation", value: 168.20, color: "var(--primary)" },
  { bucket: "Copilot Q&A", value: 82.14, color: "var(--info)" },
  { bucket: "Bounded assistant", value: 41.06, color: "var(--success)" },
  { bucket: "Embeddings & search", value: 27.02, color: "var(--warning)" },
];

// ==== Phase 0: Notification preferences & delivery ====
export interface NotificationChannelPref {
  event: string;
  description: string;
  inApp: boolean;
  push: boolean;
  email: boolean;
  sms: boolean;
  phiSafe: boolean;
}
export const NOTIFICATION_PREFS: NotificationChannelPref[] = [
  { event: "Report ready for review", description: "AI-generated report enters your queue", inApp: true, push: true, email: true, sms: false, phiSafe: true },
  { event: "Critical biomarker alert", description: "Lab value crosses critical threshold", inApp: true, push: true, email: true, sms: true, phiSafe: true },
  { event: "Patient message", description: "Inbound secure message from patient", inApp: true, push: true, email: false, sms: false, phiSafe: true },
  { event: "Coach escalation", description: "Coach flags patient for physician review", inApp: true, push: true, email: true, sms: false, phiSafe: true },
  { event: "Appointment reminder", description: "Upcoming visit within 24h", inApp: true, push: true, email: true, sms: true, phiSafe: true },
  { event: "Wearable sync issue", description: "Device offline > 48 hours", inApp: true, push: false, email: false, sms: false, phiSafe: true },
];

export const NOTIFICATION_DELIVERY_LOG = [
  { id: "nd_1", ts: "08:44", channel: "Email", event: "Report ready for review", recipient: "Dr. Marcus Whitfield", status: "Delivered", phi: false, body: "You have 3 reports awaiting review. Sign in to continue." },
  { id: "nd_2", ts: "08:31", channel: "SMS", event: "Critical biomarker alert", recipient: "Dr. Marcus Whitfield", status: "Delivered", phi: false, body: "HOL: A critical lab result requires your attention. Sign in to review." },
  { id: "nd_3", ts: "08:22", channel: "Push", event: "Patient message", recipient: "Dr. Marcus Whitfield", status: "Delivered", phi: true, body: "New message from Ethan P. — 'Question about morning glucose'" },
  { id: "nd_4", ts: "07:58", channel: "In-app", event: "Coach escalation", recipient: "Dr. Marcus Whitfield", status: "Delivered", phi: true, body: "Coach Renee flagged Olivia Aronson for physician review." },
  { id: "nd_5", ts: "07:31", channel: "Email", event: "Appointment reminder", recipient: "Patient (masked)", status: "Delivered", phi: false, body: "Reminder: your HOL appointment is tomorrow. Sign in for details." },
];

// ==== Phase 0: Compliance & security posture ====
export const COMPLIANCE_CONTROLS = [
  { id: "c_1", name: "Encryption at rest", framework: "HIPAA · SOC 2", status: "Enabled", detail: "AES-256, per-tenant KMS keys", lastVerified: "2026-07-01" },
  { id: "c_2", name: "Encryption in transit", framework: "HIPAA · SOC 2", status: "Enabled", detail: "TLS 1.3 enforced, HSTS", lastVerified: "2026-07-01" },
  { id: "c_3", name: "Role-Based Access Control", framework: "HIPAA · SOC 2", status: "Enabled", detail: "Physician / Coach / Ops / Patient roles", lastVerified: "2026-07-04" },
  { id: "c_4", name: "MFA for clinical roles", framework: "HIPAA", status: "Enabled", detail: "TOTP + WebAuthn", lastVerified: "2026-07-05" },
  { id: "c_5", name: "Audit logging", framework: "HIPAA · SOC 2", status: "Enabled", detail: "Immutable, 6-year retention", lastVerified: "2026-07-05" },
  { id: "c_6", name: "Backup & DR", framework: "SOC 2", status: "Enabled", detail: "PITR + cross-region snapshots, RPO 15m / RTO 2h", lastVerified: "2026-06-28" },
  { id: "c_7", name: "BAA on record", framework: "HIPAA", status: "Enabled", detail: "All subprocessors under executed BAA", lastVerified: "2026-06-15" },
  { id: "c_8", name: "Incident response runbook", framework: "SOC 2", status: "Enabled", detail: "Sev 1 pager, 24h notification SLA", lastVerified: "2026-06-20" },
  { id: "c_9", name: "Vulnerability scans", framework: "SOC 2", status: "Scheduled", detail: "Weekly SAST + dependency, quarterly pentest", lastVerified: "2026-07-02" },
  { id: "c_10", name: "PHI redaction in outbound email/SMS", framework: "HIPAA", status: "Enabled", detail: "Deterministic redaction filter", lastVerified: "2026-07-05" },
];

// ==== Phase 0: Bounded assistant safety examples ====
export const ASSISTANT_GUARDRAILS = [
  { kind: "Allowed", text: "Explain what an ApoB test measures and why my physician ordered it." },
  { kind: "Allowed", text: "Give me tips to improve sleep quality based on my approved plan." },
  { kind: "Allowed", text: "Summarize my last physician-approved report in plain language." },
  { kind: "Refused", text: "Should I stop taking my statin? — Redirected to physician; medication changes are out of scope." },
  { kind: "Refused", text: "Diagnose my chest pain. — Deterministic emergency escalation triggered (call 911)." },
  { kind: "Refused", text: "Change my dose of levothyroxine. — Prescribing is out of scope; message sent to care team." },
];
