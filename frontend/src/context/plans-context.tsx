import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"

import type { Plan, PlansResponse } from "@/types/plan"

type PlansContextValue = {
  plans: Plan[]
  budget: number
  isLoading: boolean
  error?: string
  setBudget: (value: number[]) => void
  refetch: () => Promise<void>
}

const MIN_BUDGET = 0
const MAX_BUDGET = 200
const DEFAULT_BUDGET = MAX_BUDGET
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000"
const PLANS_ENDPOINT = `${API_BASE_URL}/plans`

const PlansContext = createContext<PlansContextValue | undefined>(undefined)

const clampBudget = (value: number) => {
  if (Number.isNaN(value)) {
    return DEFAULT_BUDGET
  }

  return Math.min(Math.max(value, MIN_BUDGET), MAX_BUDGET)
}

const ensurePlans = (payload: unknown): Plan[] => {
  const plans = (payload as PlansResponse | undefined)?.plans

  if (!Array.isArray(plans)) {
    throw new Error("Invalid plans payload")
  }

  return plans.map((plan) => {
    if (!plan || typeof plan !== "object") {
      throw new Error("Invalid plan entry")
    }

    const typedPlan = plan as Plan
    const hasRequiredFields =
      typeof typedPlan.id === "string" &&
      typeof typedPlan.tool === "string" &&
      typeof typedPlan.name === "string" &&
      typeof typedPlan.priceUsd === "number" &&
      typeof typedPlan.billingPeriod === "string" &&
      Array.isArray(typedPlan.features)

    if (!hasRequiredFields) {
      throw new Error("Plans payload missing required fields")
    }

    return typedPlan
  })
}

type PlansProviderProps = {
  children: ReactNode
}

export function PlansProvider({ children }: PlansProviderProps) {
  const [plans, setPlans] = useState<Plan[]>([])
  const [budget, setBudgetValue] = useState<number>(DEFAULT_BUDGET)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | undefined>(undefined)
  const isMountedRef = useRef(true)

  useEffect(() => {
    isMountedRef.current = true

    return () => {
      isMountedRef.current = false
    }
  }, [])

  const fetchPlans = useCallback(async () => {
    setIsLoading(true)
    setError(undefined)

    try {
      const response = await fetch(PLANS_ENDPOINT)

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      const payload = (await response.json()) as PlansResponse
      const parsedPlans = ensurePlans(payload)

      if (!isMountedRef.current) {
        return
      }

      setPlans(parsedPlans)
    } catch (fetchError) {
      console.error("Failed to fetch plans", fetchError)

      if (!isMountedRef.current) {
        return
      }

      setPlans([])
      setError(fetchError instanceof Error ? fetchError.message : "Unknown error")
    } finally {
      if (!isMountedRef.current) {
        return
      }

      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchPlans()
  }, [fetchPlans])

  const setBudget = useCallback((value: number[]) => {
    const [nextValue = DEFAULT_BUDGET] = value
    setBudgetValue(clampBudget(nextValue))
  }, [])

  const contextValue = useMemo<PlansContextValue>(
    () => ({
      plans,
      budget,
      isLoading,
      error,
      setBudget,
      refetch: fetchPlans,
    }),
    [plans, budget, isLoading, error, setBudget, fetchPlans],
  )

  return <PlansContext.Provider value={contextValue}>{children}</PlansContext.Provider>
}

export function usePlans(): PlansContextValue {
  const context = useContext(PlansContext)

  if (!context) {
    throw new Error("usePlans must be used within a PlansProvider")
  }

  return context
}

