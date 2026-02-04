import { describe, expect, beforeEach, afterEach, it, vi } from "vitest"
import { act, fireEvent, render, screen } from "@testing-library/react"

import { BudgetSlider } from "@/components/budget-slider"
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

const mockFetch = vi.fn()

describe("BudgetSlider", () => {
  beforeEach(() => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ plans: [] }),
    } as Response)
    vi.stubGlobal("fetch", mockFetch)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.clearAllMocks()
  })

  it("renders with range 0-200 and displays formatted default value", async () => {
    await act(async () => {
      render(
        <PlansProvider>
          <BudgetSlider />
        </PlansProvider>,
      )
    })

    const slider = screen.getByRole("slider", { name: /budget/i })
    expect(slider).toHaveAttribute("min", "0")
    expect(slider).toHaveAttribute("max", "200")
    expect(screen.getAllByText("$200.00")[0]).toBeInTheDocument()
  })

  it("calls onValueChange and updates displayed value when the slider changes", async () => {
    await act(async () => {
      render(
        <PlansProvider>
          <BudgetSlider />
        </PlansProvider>,
      )
    })

    const slider = screen.getByRole("slider", { name: /budget/i })
    await act(async () => {
      fireEvent.change(slider, { target: { value: "50" } })
    })

    expect(slider).toHaveValue("50")
    expect(screen.getByText("$50.00")).toBeInTheDocument()
  })
})

