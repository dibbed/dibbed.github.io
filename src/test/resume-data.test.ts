import { describe, expect, it } from "vitest";
import { achievements, education, experiences, profile, projects } from "@/data/resume-data";

describe("public portfolio content", () => {
  it("links every featured project to its public repository", () => {
    expect(projects).toHaveLength(15);
    expect(new Set(projects.map((project) => project.repoUrl)).size).toBe(projects.length);
    for (const project of projects) {
      expect(project.repoUrl).toMatch(/^https:\/\/github\.com\/dibbed\/[\w.-]+$/);
      expect(project.description).toBeTruthy();
      expect(project.descriptionFa).toBeTruthy();
    }
  });

  it("provides a first-use link for all showcased repositories", () => {
    for (const project of projects) {
      expect(project.startUrl?.startsWith(project.repoUrl ?? "missing")).toBe(true);
    }
    expect(achievements.find((item) => item.label === "Project Showcases")?.value).toBe(String(projects.length));
    expect(achievements.find((item) => item.label === "Supported OS Targets")?.value).toBe("2");
  });

  it("keeps ComputerPilot positioning and platform scope accurate", () => {
    const pilot = projects.find((project) => project.name === "ComputerPilot MCP");
    expect(pilot?.description).toContain("computer use");
    expect(pilot?.description).toContain("document operations");
    expect(pilot?.highlights?.join(" ")).toContain("experimental macOS");
    expect(pilot?.terminalPreview?.command).toBe("python -m scripts.read_only_demo");
    expect(pilot?.caseStudy?.evidence.some((item) => item.url.endsWith("COMPARISON.md"))).toBe(true);
  });

  it("uses the renamed Telegram Voice Streamer repository and accurate stack", () => {
    const streamer = projects.find((project) => project.name === "Telegram Voice Streamer");
    expect(streamer?.repoUrl).toBe("https://github.com/dibbed/telegram-voice-streamer");
    expect(streamer?.tech).toContain("Kurigram");
    expect(streamer?.description).toContain("Self-hosted");
    expect(streamer?.architecture?.summary).toContain("not independently benchmarked");
    expect(JSON.stringify(projects)).not.toContain("tg-vc-player-saas");
  });

  it("links the published voice streamer alpha and the bilingual RAG evaluation", () => {
    const streamer = projects.find((project) => project.name === "Telegram Voice Streamer");
    expect(streamer?.packageUrl).toBe("https://pypi.org/project/telegram-voice-streamer/");
    expect(streamer?.description).toContain("alpha");
    const rag = projects.find((project) => project.name === "TenantRAG");
    expect(rag?.caseStudy?.approach).toContain("offline deterministic judge");
    expect(rag?.caseStudy?.evidence.some((item) => item.url.endsWith("rag-evaluation-report.md"))).toBe(true);
  });

  it("links the published TTSKit package and source-backed evidence", () => {
    const tts = projects.find((project) => project.name === "TTSKit");
    expect(tts?.packageName).toBe("ttskit-multi-engine");
    expect(tts?.packageUrl).toBe("https://pypi.org/project/ttskit-multi-engine/");
    expect(tts?.caseStudy?.evidence.some((item) => item.url.includes("benchmark-persian.md"))).toBe(true);
    expect(tts?.terminalPreview?.command).toBe("pip install ttskit-multi-engine");
  });

  it("links the periodic table demo without implying the API is hosted", () => {
    const periodicTable = projects.find((project) => project.name === "Smart Periodic Table");
    expect(periodicTable?.demoUrl).toBe("https://dibbed.github.io/smart-periodic-table-fullstack/");
    expect(periodicTable?.description).toContain("statically");
    expect(periodicTable?.description).toContain("schematic");
    expect(periodicTable?.tech).toContain("Playwright");
    expect(periodicTable?.architecture?.mermaid).toContain("Canonical element snapshot");
    expect(periodicTable?.caseStudy?.evidence.some((item) => item.url.endsWith("DATA_AND_SCIENCE.md"))).toBe(true);
    expect(periodicTable?.caseStudy?.evidence.some((item) => item.url.endsWith("ci.yml"))).toBe(true);
  });

  it("reflects the small-project safety changes without claiming live verification", () => {
    const find = (name: string) => projects.find((project) => project.name === name);
    expect(find("CLI Orchestrator")?.architecture?.summary).toContain("not an OS sandbox");
    expect(find("JobVision Auto-Apply")?.description).toContain("preview-only default");
    expect(find("Nginx SSL Auto")?.description).toContain("restoration of previous configuration");
    expect(find("IranConcert Scanner")?.description).toContain("manual order submission by default");
    expect(find("Redis & Mongo Backup Tool")?.description).toContain("streaming binary-safe");
    expect(find("CLI Orchestrator")?.terminalPreview).toBeUndefined();
    expect(find("Nginx SSL Auto")?.terminalPreview).toBeUndefined();
  });

  it("lists both verified university qualifications with distinct completion statuses", () => {
    expect(education).toHaveLength(2);
    expect(education[0]).toMatchObject({
      degree: "Bachelor's in Psychology (In Progress)",
      degreeFa: "کارشناسی روان‌شناسی (در حال تحصیل)",
      institution: "Islamic Azad University, Gorgan",
      period: "In progress",
    });
    expect(education[1]).toMatchObject({
      degree: "Associate Degree in Computer Studies",
      degreeFa: "کاردانی کامپیوتر",
      institution: "Islamic Azad University, Gorgan",
      period: "Completed",
      periodFa: "فارغ‌التحصیل",
    });
    expect(education.every((item) => item.institutionFa === "دانشگاه آزاد اسلامی، گرگان")).toBe(true);
  });

  it("does not repeat unverifiable old benchmark and user-count claims", () => {
    const content = JSON.stringify({ profile, achievements, experiences, projects });
    expect(content).not.toMatch(/400K\+|4200 RPS|500-800 RPS|99\.5%|82% test coverage|87% test coverage|6\.5\+ years/i);
  });
});
