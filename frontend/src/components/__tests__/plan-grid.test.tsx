import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"

import { PlanGrid } from "@/components/plan-grid"
import type { Plan } from "@/types/plan"

const basePlan: Plan = {
  id: "base",
  tool: "cursor",
  name: "Base Plan",
  priceUsd: 0,
  billingPeriod: "monthly",
  features: ["feature"],
}

describe("PlanGrid and PlanColumn", () => {
  it("renders four columns with placeholders for tools without plans", () => {
    render(<PlanGrid plans={[]} budget={0} />)

    expect(screen.getByText("GitHub Copilot")).toBeInTheDocument()
    expect(screen.getByText("Cursor")).toBeInTheDocument()
    expect(screen.getByText("Claude Code")).toBeInTheDocument()
    expect(screen.getByText("Windsurf")).toBeInTheDocument()

    const placeholders = screen.getAllByText(/No plans available under the current budget/i)
    expect(placeholders).toHaveLength(4)
  })

  it("filters plans by budget and keeps column structure", () => {
    const plans: Plan[] = [
      { ...basePlan, id: "cursor-free", tool: "cursor", name: "Cursor Free", priceUsd: 0 },
      { ...basePlan, id: "cursor-pro", tool: "cursor", name: "Cursor Pro", priceUsd: 20 },
      { ...basePlan, id: "copilot-business", tool: "copilot", name: "Copilot Business", priceUsd: 19 },
      { ...basePlan, id: "windsurf-pro", tool: "windsurf", name: "Windsurf Pro", priceUsd: 25 },
    ]

    const { container } = render(<PlanGrid plans={plans} budget={19} />)

    expect(container.firstChild).toHaveClass("grid-cols-1")
    expect(container.firstChild).toHaveClass("md:grid-cols-2")
    expect(container.firstChild).toHaveClass("lg:grid-cols-4")

    expect(screen.getByText("Cursor Free")).toBeInTheDocument()
    expect(screen.queryByText("Cursor Pro")).not.toBeInTheDocument()
    expect(screen.getByText("Copilot Business")).toBeInTheDocument()
    expect(screen.queryByText("Windsurf Pro")).not.toBeInTheDocument()

    expect(screen.getByText("Claude Code").closest("div")).toHaveTextContent(
      "No plans available under the current budget.",
    )
  })
})

