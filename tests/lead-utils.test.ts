import { describe, expect, it } from "vitest";
import {
  buildDispatcherEmail,
  countLeadsByUrgency,
  formatField,
  getLatestUrgentLead,
  sampleLeads
} from "../src/lib/leads";

describe("lead utilities", () => {
  it("counts leads by urgency for the dashboard summary", () => {
    expect(countLeadsByUrgency(sampleLeads)).toEqual({
      emergency: 3,
      sameDay: 1,
      standard: 1
    });
  });

  it("returns the newest urgent lead first", () => {
    expect(getLatestUrgentLead(sampleLeads)?.serviceType).toBe("Electrical");
    expect(getLatestUrgentLead(sampleLeads)?.customerName).toBe("Jordan Lee");
  });

  it("formats missing fields as Unknown instead of blank values", () => {
    expect(formatField("")).toBe("Unknown");
    expect(formatField(undefined)).toBe("Unknown");
    expect(formatField("  Miami, FL  ")).toBe("Miami, FL");
  });

  it("builds a dispatcher email with required lead details", () => {
    const email = buildDispatcherEmail(sampleLeads[0]);

    expect(email.subject).toContain("EMERGENCY HVAC");
    expect(email.body).toContain("Customer: Maria Torres");
    expect(email.body).toContain("Issue: AC stopped cooling");
    expect(email.body).toContain("Callback window: ASAP");
    expect(email.body).not.toContain("undefined");
  });
});
