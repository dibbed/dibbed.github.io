import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { HiringTrail } from "@/components/HiringTrail";
import { Research } from "@/components/Research";
import content from "@/data/portfolio-content.json";
import { projects } from "@/data/resume-data";

afterEach(()=>cleanup());
describe("work-first portfolio and reviewed content",()=>{
  it("offers four real role-specific CVs and an explicit project inquiry",()=>{
    render(<LanguageProvider><MemoryRouter future={{v7_startTransition:true,v7_relativeSplatPath:true}}><HiringTrail/></MemoryRouter></LanguageProvider>);
    expect(screen.getByRole("heading",{name:"Work with me"})).toBeTruthy();
    for(const cv of content.resumes) expect(screen.getByRole("link",{name:new RegExp(cv.title.en)})).toHaveAttribute("href","/"+cv.file);
    expect(screen.getByRole("link",{name:"Discuss a project"}).getAttribute("href")).toMatch(/^mailto:.*subject=Project%20inquiry/);
    expect(screen.getByRole("heading",{name:"Hire me"})).toBeTruthy();
    expect(screen.getByRole("heading",{name:"Use my projects"})).toBeTruthy();
  });
  it("keeps all public projects while elevating five and accurately distinguishing beta and paused status",()=>{
    expect(projects.map(p=>p.name)).toEqual(content.projects.map(p=>p.name));
    expect(projects.filter(p=>p.featured).map(p=>p.name)).toEqual(["ComputerPilot MCP","TenantRAG","TTSKit","Telegram Voice Streamer","Psychology Atlas"]);
    expect(projects.find(p=>p.name==="Rahvane")?.portfolio?.status).toBe("paused");
    expect(projects.find(p=>p.name==="TenantRAG")?.portfolio?.note?.en).toContain("not production-ready");
  });
  it("keeps the research results separate from clinical claims",()=>{
    render(<LanguageProvider><Research/></LanguageProvider>);
    expect(screen.getByText(/Not peer-reviewed or validated/)).toBeTruthy();
    expect(screen.getByText(/Neither cohort contrast establishes/)).toBeTruthy();
    expect(screen.getByText(/No general trimming benefit established/)).toBeTruthy();
    expect(screen.getAllByRole("link",{name:"Methods & results"})).toHaveLength(2);
  });
  it("can open the evidence-first hiring disclosure",()=>{
    const {container}=render(<LanguageProvider><MemoryRouter future={{v7_startTransition:true,v7_relativeSplatPath:true}}><HiringTrail/></MemoryRouter></LanguageProvider>);
    const details=container.querySelector("details")!;
    expect(details.open).toBe(false);
    fireEvent.click(details.querySelector("summary")!);
    expect(details.open).toBe(true);
  });
});
