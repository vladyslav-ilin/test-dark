import { Card } from "@/components/ui/card"
import { ArrowUp, ArrowDown, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface MetricCardProps {
  label: string
  value: string | number
  change?: string
  trend?: "up" | "down"
  icon?: LucideIcon
}

export function MetricCard({ label, value, change, trend, icon: Icon }: MetricCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-3xl font-bold tracking-tight">{value}</p>
          {change && (
            <div className="flex items-center gap-1 text-sm">
              {trend === "up" ? (
                <ArrowUp className="h-4 w-4 text-accent" />
              ) : trend === "down" ? (
                <ArrowDown className="h-4 w-4 text-chart-3" />
              ) : null}
              <span className={cn("font-medium", trend === "up" && "text-accent", trend === "down" && "text-chart-3")}>
                {change}
              </span>
            </div>
          )}
        </div>
        {Icon && (
          <div className="p-3 bg-primary/10 rounded-lg">
            <Icon className="h-6 w-6 text-primary" />
          </div>
        )}
      </div>
    </Card>
  )
}
