import { describe, it, expect } from "vitest";
import { profile, metrics, projects, contactMailto } from "./portfolio";

describe("Truthful portfolio data", () => {
  it("uses the supplied 300+ AD request metric", () => {
    expect(metrics.find((m) => m.label === "AD service requests")).toMatchObject({
      value: 300,
      suffix: "+",
    });
  });
  it("uses the supplied 250+ supported device metric", () => {
    expect(metrics.find((m) => m.label === "Windows devices supported")).toMatchObject({
      value: 250,
      suffix: "+",
    });
  });
  it("uses the supplied 96% SLA compliance", () => {
    expect(metrics.find((m) => m.label === "SLA compliance")).toMatchObject({
      value: 96,
      suffix: "%",
    });
  });
  it("uses the supplied 20% setup improvement", () => {
    expect(metrics.find((m) => m.label === "Faster workstation setup")).toMatchObject({
      value: 20,
      suffix: "%",
    });
  });
  it("keeps all six unverified projects planned without invented repositories", () => {
    expect(projects).toHaveLength(6);
    projects.forEach((p) => {
      expect(p.status).toBe("Planned");
      expect(p.githubUrl).toBeNull();
    });
  });
  it("links the genuine uploaded PDF", () => {
    expect(profile.resumeUrl).toMatch(/^\/__l5e\/assets-v1\/[^/]+\/Kunal-Deshmukh-Resume\.pdf$/);
  });
  it("composes a real email draft addressed to Kunal without claiming delivery", () => {
    const url = contactMailto({
      name: "Hiring Manager",
      email: "hiring@example.com",
      subject: "IT support & infrastructure",
      message: "Discuss the opportunity.",
    });
    expect(url.split("?")[0]).toBe("mailto:kunaldeshmukh2027@gmail.com");
    const query = new URLSearchParams(url.split("?")[1]);
    expect(query.get("subject")).toBe("IT support & infrastructure");
    expect(query.get("body")).toBe(
      "Name: Hiring Manager\nEmail: hiring@example.com\n\nDiscuss the opportunity.",
    );
  });
});
