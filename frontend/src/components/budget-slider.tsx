import { useMemo } from "react"

import { Slider } from "@/components/ui/slider"
import { usePlans } from "@/context/plans-context"

const MIN_BUDGET = 0
const MAX_BUDGET = 200

const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

export function BudgetSlider() {
  const { budget, setBudget } = usePlans()

  const displayValue = useMemo(() => formatter.format(budget), [budget])

  return (
    <div className="flex flex-col gap-3 rounded-lg border bg-card p-4 shadow-sm">
      <div className="flex items-baseline justify-between gap-2">
        <div className="text-sm font-medium text-muted-foreground">Budget</div>
        <div className="text-xl font-semibold tabular-nums">{displayValue}</div>
      </div>
      <Slider
        aria-label="Budget"
        value={[budget]}
        min={MIN_BUDGET}
        max={MAX_BUDGET}
        step={1}
        onValueChange={setBudget}
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{formatter.format(MIN_BUDGET)}</span>
        <span>{formatter.format(MAX_BUDGET)}</span>
      </div>
    </div>
  )
}

