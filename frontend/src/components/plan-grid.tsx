import { PlanColumn } from "@/components/plan-column"
import type { Plan } from "@/types/plan"

const TOOL_ORDER: Plan["tool"][] = ["copilot", "cursor", "claude-code", "windsurf"]

type PlanGridProps = {
  plans: Plan[]
  budget: number
}

export function PlanGrid({ plans, budget }: PlanGridProps) {
  const eligiblePlans = plans.filter((plan) => plan.priceUsd <= budget)

  const plansByTool = TOOL_ORDER.map((tool) => ({
    tool,
    plans: eligiblePlans.filter((plan) => plan.tool === tool),
  }))

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {plansByTool.map(({ tool, plans: toolPlans }) => (
        <PlanColumn key={tool} tool={tool} plans={toolPlans} />
      ))}
    </div>
  )
}

