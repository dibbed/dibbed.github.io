import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { MemoryRouter } from "react-router-dom";
import { Projects } from "@/components/Projects";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { LightweightModeProvider } from "@/hooks/use-lightweight-mode";

afterEach(() => cleanup());

function ProjectHarness() {
  const [area, setArea] = useState("All");
  const [query, setQuery] = useState("");
  return (
    <LightweightModeProvider>
      <LanguageProvider>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Projects
          activeFilter={area}
          onFilterChange={setArea}
          searchQuery={query}
          onSearchChange={setQuery}
        />
        </MemoryRouter>
      </LanguageProvider>
    </LightweightModeProvider>
  );
}

describe("project portfolio interactions", () => {
  it("shows three flagship systems alongside all twelve other projects", () => {
    const { container } = render(<ProjectHarness />);
    expect(container.querySelectorAll('#projects [id^="project-"]')).toHaveLength(15);
    expect(screen.getAllByText("ComputerPilot MCP").length).toBeGreaterThan(0);
    expect(screen.getAllByText("TenantRAG").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Psychology Atlas").length).toBeGreaterThan(0);
  });

  it("links to the real samples and searchable project guides", () => {
    render(<ProjectHarness />);
    expect(screen.getByRole("link", { name: "Try real project samples" }).getAttribute("href")).toBe("/try/");
    expect(screen.getByRole("link", { name: "Searchable project guides" }).getAttribute("href")).toBe("/guides/");
  });

  it("searches project names and shows an honest empty state", () => {
    const { container } = render(<ProjectHarness />);
    const search = screen.getByRole("searchbox");
    fireEvent.change(search, { target: { value: "TenantRAG" } });
    expect(container.querySelectorAll("#projects h3")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "TenantRAG" })).toBeTruthy();

    fireEvent.change(search, { target: { value: "ThisRepoDoesNotExist123" } });
    expect(container.querySelectorAll("#projects h3")).toHaveLength(0);
    expect(screen.getByText("No projects match the current filter.")).toBeTruthy();
  });

  it("finds the published speech SDK by distribution name and links to PyPI", () => {
    render(<ProjectHarness />);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "ttskit-multi-engine" } });
    expect(screen.getByRole("heading", { name: "TTSKit" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "PyPI package" }).getAttribute("href")).toBe(
      "https://pypi.org/project/ttskit-multi-engine/"
    );
  });

  it("filters by real focus tags instead of just scrolling to the full list", () => {
    const { container } = render(<ProjectHarness />);
    fireEvent.click(screen.getByRole("button", { name: /^Psychology\s+4$/ }));
    const headings = Array.from(container.querySelectorAll("#projects h3")).map((el) => el.textContent);
    expect(headings).toEqual(["Psychology Atlas", "RT Retest Transfer", "ADHD Reaction-Time Clustering", "Reaction-Time Clustering Utility"]);
    expect(screen.getByRole("button", { name: /^Psychology\s+4$/ }).getAttribute("aria-pressed")).toBe("true");
  });

  it("opens an inspectable engineering note with source links", async () => {
    render(<ProjectHarness />);
    fireEvent.click(screen.getAllByRole("button", { name: /View Architecture/ })[0]);
    const tab = await screen.findByRole("tab", { name: /Engineering Notes/ });
    fireEvent.mouseDown(tab, { button: 0, ctrlKey: false });
    fireEvent.click(tab);
    const source = screen.getByRole("link", { name: /Platform capability tests/ });
    expect(source.getAttribute("href")).toBe(
      "https://github.com/dibbed/computerpilot-mcp/blob/main/tests/test_platform_capabilities.py"
    );
  });

  it("identifies sample shell output as illustrative rather than proven CI results", async () => {
    render(<ProjectHarness />);
    fireEvent.click(screen.getAllByRole("button", { name: /View Architecture/ })[0]);
    const terminalTab = await screen.findByRole("tab", { name: /Terminal Preview/ });
    fireEvent.mouseDown(terminalTab, { button: 0, ctrlKey: false });
    fireEvent.click(terminalTab);
    expect(screen.getByText(/not a recorded test run or live shell output/i)).toBeTruthy();
    expect(screen.getByText(/python -m scripts\.read_only_demo/i)).toBeTruthy();
  });
});
