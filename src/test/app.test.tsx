import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import App from "../App";
import { ThemeProvider } from "../hooks/useTheme";


function renderApp(path = "/") {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </ThemeProvider>,
  );
}

describe("portfolio app", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.setAttribute("data-theme", "dark");
  });

  it("renders the navbar and hero", () => {
    renderApp("/");
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /I am Alen George/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View projects/i })).toBeInTheDocument();
  });

  it("renders the About page", async () => {
    renderApp("/about");
    expect(
      await screen.findByRole("heading", { name: /Know who I am/i }, { timeout: 4000 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Sheridan College/i)).toBeInTheDocument();
  });

  it("renders the Projects page", async () => {
    renderApp("/project");
    expect(await screen.findByRole("heading", { name: /My recent works/i })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Enterprise Stock Portfolio Analytics Engine/i }),
    ).toBeInTheDocument();
  });

  it("renders the Resume page", async () => {
    renderApp("/resume");
    expect(await screen.findByRole("heading", { name: /Curriculum vitae/i })).toBeInTheDocument();
    expect(screen.getByTitle(/resume PDF preview/i)).toBeInTheDocument();
  });

  it("filters projects by category", async () => {
    const user = userEvent.setup();
    renderApp("/project");
    await screen.findByRole("heading", { name: /My recent works/i });

    await user.click(screen.getByRole("button", { name: "Earlier work" }));

    expect(screen.getByText(/Showing 4 projects/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /Enterprise Stock Portfolio Analytics Engine/i }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Snake Game/i })).toBeInTheDocument();
  });

  it("toggles theme and persists the choice", async () => {
    const user = userEvent.setup();
    renderApp("/");

    const toggle = screen.getByRole("button", { name: /Switch to light theme/i });
    await user.click(toggle);

    await waitFor(() => {
      expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    });
    expect(localStorage.getItem("ag-theme")).toBe("light");
    expect(screen.getByRole("button", { name: /Switch to dark theme/i })).toBeInTheDocument();
  });

  it("renders the 404 page for unknown routes", async () => {
    renderApp("/this-route-does-not-exist");
    expect(await screen.findByRole("heading", { name: /Page not found/i })).toBeInTheDocument();
  });
});
