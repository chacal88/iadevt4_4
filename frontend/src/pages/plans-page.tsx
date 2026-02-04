import { BudgetSlider } from "@/components/budget-slider"
import { ModeToggle } from "@/components/mode-toggle"
import { PlanGrid } from "@/components/plan-grid"
import { Button } from "@/components/ui/button"
import { usePlans } from "@/context/plans-context"

const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

export function PlansPage() {
  const { plans, budget, isLoading, error, refetch } = usePlans()

  if (isLoading) {
    return (
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10">
        <div className="h-16 animate-pulse rounded-lg bg-muted" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-48 animate-pulse rounded-lg bg-muted" />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-16 text-center">
        <p className="text-lg font-semibold text-foreground">Unable to load plans right now.</p>
        <p className="text-sm text-muted-foreground">{error}</p>
        <Button onClick={() => void refetch()}>Retry</Button>
      </div>
    )
  }

  const eligiblePlans = plans.filter((plan) => plan.priceUsd <= budget)
  const hasPlans = eligiblePlans.length > 0

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10">
      <header className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-muted-foreground">AI Plans Comparator</p>
          <h1 className="text-3xl font-bold text-foreground">Find the best AI coding plan for your budget</h1>
          <p className="text-sm text-muted-foreground">
            Plans priced at {formatter.format(budget)} or less are shown. Adjust the slider to see your options.
          </p>
        </div>
        <ModeToggle />
      </header>

      <BudgetSlider />

      {hasPlans ? (
        <PlanGrid plans={plans} budget={budget} />
      ) : (
        <div className="rounded-lg border border-dashed bg-muted/30 px-6 py-12 text-center">
          <p className="text-lg font-semibold text-foreground">No plans match this budget yet.</p>
          <p className="text-sm text-muted-foreground">
            Increase the budget to see available options across Copilot, Cursor, Claude Code, and Windsurf.
          </p>
        </div>
      )}
    </div>
  )
}

