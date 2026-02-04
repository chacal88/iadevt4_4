import { PlanCard } from "@/components/plan-card"
import type { Plan } from "@/types/plan"

const TOOL_LABELS: Record<Plan["tool"], string> = {
  copilot: "GitHub Copilot",
  cursor: "Cursor",
  "claude-code": "Claude Code",
  windsurf: "Windsurf",
}

type PlanColumnProps = {
  tool: Plan["tool"]
  plans: Plan[]
}

export function PlanColumn({ tool, plans }: PlanColumnProps) {
  const title = TOOL_LABELS[tool]

  return (
    <div className="flex h-full flex-col gap-3">
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      {plans.length === 0 ? (
        <div className="rounded-lg border border-dashed bg-muted/30 px-4 py-6 text-sm text-muted-foreground">
          No plans available under the current budget.
        </div>
      ) : (
        <div className="flex flex-1 flex-col gap-3">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      )}
    </div>
  )
}

