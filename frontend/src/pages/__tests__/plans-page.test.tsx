import { describe, expect, beforeEach, afterEach, afterAll, it, vi } from "vitest"
import { render, screen, fireEvent, waitFor } from "@testing-library/react"

import { PlansPage } from "@/pages/plans-page"
import { PlansProvider } from "@/context/plans-context"

vi.mock("@/components/ui/slider", () => ({
  Slider: ({
    value,
    min,
    max,
    onValueChange,
    ...props
  }: {
    value: number[]
    min: number
    max: number
    onValueChange?: (value: number[]) => void
  }) => (
    <input
      type="range"
      role="slider"
      aria-label={props["aria-label"] ?? "Budget"}
      min={min}
      max={max}
      value={value[0]}
      data-testid="budget-slider"
      onChange={(event) => onValueChange?.([Number(event.target.value)])}
    />
  ),
}))

const plans = [
  {
    id: "cursor-free",
    tool: "cursor",
    name: "Cursor Free",
    priceUsd: 0,
    billingPeriod: "monthly",
    features: ["Chat"],
  },
  {
    id: "cursor-pro",
    tool: "cursor",
    name: "Cursor Pro",
    priceUsd: 20,
    billingPeriod: "monthly",
    features: ["Chat"],
  },
  {
    id: "copilot-business",
    tool: "copilot",
    name: "Copilot Business",
    priceUsd: 19,
    billingPeriod: "monthly",
    features: ["Chat"],
  },
  {
    id: "claude-team",
    tool: "claude-code",
    name: "Claude Team",
    priceUsd: 30,
    billingPeriod: "monthly",
    features: ["Chat"],
  },
] as const

const mockFetch = vi.fn()
const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {})

const renderPage = () =>
  render(
    <PlansProvider>
      <PlansPage />
    </PlansProvider>,
  )

describe("PlansPage integration", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    consoleErrorSpy.mockClear()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  afterAll(() => {
    consoleErrorSpy.mockRestore()
  })

  it("loads plans, renders grid responsively and filters cumulatively by budget", async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ plans }),
    } as Response)
    vi.stubGlobal("fetch", mockFetch)

    renderPage()

    expect(await screen.findByText("Find the best AI coding plan for your budget")).toBeInTheDocument()
    expect(await screen.findByText("Copilot Business")).toBeInTheDocument()
    expect(screen.getByText("Cursor Free")).toBeInTheDocument()
    expect(screen.getByText("Cursor Pro")).toBeInTheDocument()

    const grid = screen.getByText("GitHub Copilot").closest(".grid")
    expect(grid?.className).toContain("grid-cols-1")
    expect(grid?.className).toContain("md:grid-cols-2")
    expect(grid?.className).toContain("lg:grid-cols-4")

    const slider = screen.getByRole("slider", { name: /budget/i })
    fireEvent.change(slider, { target: { value: "0" } })

    await waitFor(() => {
      expect(screen.queryByText("Cursor Pro")).not.toBeInTheDocument()
    })
    expect(screen.getByText("Cursor Free")).toBeInTheDocument()

    fireEvent.change(slider, { target: { value: "20" } })

    await waitFor(() => {
      expect(screen.getByText("Cursor Free")).toBeInTheDocument()
      expect(screen.getByText("Cursor Pro")).toBeInTheDocument()
    })
  })

  it("shows error state and retries fetching when retry is clicked", async () => {
    mockFetch
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ plans }),
      } as Response)

    vi.stubGlobal("fetch", mockFetch)

    renderPage()

    expect(await screen.findByText("Unable to load plans right now.")).toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: /retry/i }))

    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledTimes(2)
      expect(screen.getByText("Cursor Free")).toBeInTheDocument()
    })
  })
})

