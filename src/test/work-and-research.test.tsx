import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { HiringTrail } from "@/components/HiringTrail";
import { ProjectInquiry } from "@/components/ProjectInquiry";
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
  it("explains why a whitespace-only project description cannot be submitted",()=>{
    render(<LanguageProvider><ProjectInquiry/></LanguageProvider>);
    fireEvent.click(screen.getByText("Prepare a project inquiry"));
    fireEvent.change(screen.getByLabelText(/Service/),{target:{value:"Backend & SaaS"}});
    fireEvent.change(screen.getByLabelText(/Project goal and scope/),{target:{value:"   "}});
    fireEvent.click(screen.getByRole("button",{name:"Prepare message"}));
    expect(screen.getByRole("alert")).toHaveTextContent("Please describe your project");
    expect(screen.queryByRole("link",{name:"Open email draft"})).toBeNull();
  });
  it("prepares a draft without sending or storing inquiry data",()=>{
    render(<LanguageProvider><ProjectInquiry/></LanguageProvider>);
    fireEvent.click(screen.getByText("Prepare a project inquiry"));
    fireEvent.change(screen.getByLabelText(/Service/),{target:{value:"Backend & SaaS"}});
    fireEvent.change(screen.getByLabelText(/Project goal and scope/),{target:{value:"Order lifecycle integration"}});
    fireEvent.click(screen.getByRole("button",{name:"Prepare message"}));
    const href=screen.getByRole("link",{name:"Open email draft"}).getAttribute("href")!;
    expect(href).toMatch(/^mailto:/);
    expect(decodeURIComponent(href)).toContain("Order lifecycle integration");
    expect(localStorage.getItem("project-inquiry")).toBeNull();
    expect(screen.getByText(/Nothing is stored or sent/)).toBeTruthy();
  });
  it("can open the evidence-first hiring disclosure",()=>{
    const {container}=render(<LanguageProvider><MemoryRouter future={{v7_startTransition:true,v7_relativeSplatPath:true}}><HiringTrail/></MemoryRouter></LanguageProvider>);
    const details=container.querySelector("details")!;
    const evidence = screen.getByText("Evidence-first hiring trail").closest("details")!;
    expect(evidence.open).toBe(false);
    fireEvent.click(evidence.querySelector("summary")!);
    expect(evidence.open).toBe(true);
    expect(details.open).toBe(false);
  });
});
