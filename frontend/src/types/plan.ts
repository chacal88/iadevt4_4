export interface Plan {
  id: string
  tool: "copilot" | "cursor" | "claude-code" | "windsurf"
  name: string
  priceUsd: number
  billingPeriod: "monthly" | "annual"
  features: string[]
  limits?: string
}

export interface PlansResponse {
  generatedAt?: string
  plans: Plan[]
}

