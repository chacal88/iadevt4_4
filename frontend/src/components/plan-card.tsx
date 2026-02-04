import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Plan } from "@/types/plan"

const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

type PlanCardProps = {
  plan: Plan
}

export function PlanCard({ plan }: PlanCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <CardTitle className="text-lg">{plan.name}</CardTitle>
        <CardDescription className="flex items-baseline gap-1 text-base">
          <span className="font-semibold text-foreground">{formatter.format(plan.priceUsd)}</span>
          <span className="text-xs uppercase tracking-wide text-muted-foreground">
            / {plan.billingPeriod === "monthly" ? "month" : "year"}
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        <ul className="list-disc space-y-2 pl-5 text-sm text-foreground">
          {plan.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        {plan.limits ? <p className="mt-auto text-sm text-muted-foreground">{plan.limits}</p> : null}
      </CardContent>
    </Card>
  )
}

