export type Urgency = "emergency" | "same-day" | "standard";

export type ServiceLead = {
  id: string;
  createdAt: string;
  serviceType: "HVAC" | "Plumbing" | "Electrical";
  urgency: Urgency;
  customerName: string;
  phone: string;
  addressOrZip?: string;
  issueSummary: string;
  callbackWindow: string;
  callId: string;
  status: "New" | "Alert sent" | "Needs review";
};

export type UrgencyCounts = {
  emergency: number;
  sameDay: number;
  standard: number;
};

export const sampleLeads: ServiceLead[] = [
  {
    id: "lead_001",
    createdAt: "2026-06-18T10:15:00-04:00",
    serviceType: "HVAC",
    urgency: "emergency",
    customerName: "Maria Torres",
    phone: "demo-phone-0148",
    addressOrZip: "33139",
    issueSummary: "AC stopped cooling and the home is getting hot.",
    callbackWindow: "ASAP",
    callId: "call_demo_hvac_001",
    status: "Alert sent"
  },
  {
    id: "lead_002",
    createdAt: "2026-06-18T10:22:00-04:00",
    serviceType: "Plumbing",
    urgency: "emergency",
    customerName: "Derek Martin",
    phone: "demo-phone-0172",
    addressOrZip: "Miami Beach, FL",
    issueSummary: "Water is leaking under the kitchen sink.",
    callbackWindow: "Within 30 minutes",
    callId: "call_demo_plumbing_001",
    status: "Alert sent"
  },
  {
    id: "lead_003",
    createdAt: "2026-06-18T10:28:00-04:00",
    serviceType: "Electrical",
    urgency: "emergency",
    customerName: "Jordan Lee",
    phone: "demo-phone-0195",
    addressOrZip: "33131",
    issueSummary: "Breaker keeps tripping and half the house has no power.",
    callbackWindow: "ASAP",
    callId: "call_demo_electrical_001",
    status: "Alert sent"
  },
  {
    id: "lead_004",
    createdAt: "2026-06-18T09:50:00-04:00",
    serviceType: "HVAC",
    urgency: "same-day",
    customerName: "Priya Shah",
    phone: "demo-phone-0104",
    addressOrZip: "33130",
    issueSummary: "AC is making a loud noise but still running.",
    callbackWindow: "After 2 PM",
    callId: "call_demo_hvac_002",
    status: "New"
  },
  {
    id: "lead_005",
    createdAt: "2026-06-18T09:35:00-04:00",
    serviceType: "Plumbing",
    urgency: "standard",
    customerName: "Sam Rivera",
    phone: "demo-phone-0111",
    addressOrZip: "",
    issueSummary: "Needs estimate for a bathroom faucet replacement.",
    callbackWindow: "Tomorrow morning",
    callId: "call_demo_plumbing_002",
    status: "Needs review"
  }
];

export function formatField(value?: string): string {
  const normalized = value?.trim();
  return normalized ? normalized : "Unknown";
}

export function countLeadsByUrgency(leads: ServiceLead[]): UrgencyCounts {
  return leads.reduce<UrgencyCounts>(
    (counts, lead) => {
      if (lead.urgency === "emergency") counts.emergency += 1;
      if (lead.urgency === "same-day") counts.sameDay += 1;
      if (lead.urgency === "standard") counts.standard += 1;
      return counts;
    },
    { emergency: 0, sameDay: 0, standard: 0 }
  );
}

export function getLatestUrgentLead(leads: ServiceLead[]): ServiceLead | undefined {
  return [...leads]
    .filter((lead) => lead.urgency === "emergency")
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))[0];
}

export function buildDispatcherEmail(lead: ServiceLead): { subject: string; body: string } {
  const service = lead.serviceType.toUpperCase();
  const urgency = lead.urgency.toUpperCase();

  return {
    subject: `[CallRandy] ${urgency} ${service} lead - ${formatField(lead.customerName)}`,
    body: [
      `Customer: ${formatField(lead.customerName)}`,
      `Phone: ${formatField(lead.phone)}`,
      `Service: ${lead.serviceType}`,
      `Urgency: ${lead.urgency}`,
      `Issue: ${formatField(lead.issueSummary)}`,
      `Address/ZIP: ${formatField(lead.addressOrZip)}`,
      `Callback window: ${formatField(lead.callbackWindow)}`,
      `Retell call id: ${formatField(lead.callId)}`
    ].join("\n")
  };
}

export function formatTimestamp(value: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(value));
}
