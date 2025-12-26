// Mock analytics and metrics data

import type { TrafficPoint, SignupMetric, ConversionMetric, KpiMetric } from "./types"

// Generate traffic data for last 14 days
export function getTrafficData(): TrafficPoint[] {
  const data: TrafficPoint[] = []
  const today = new Date()

  for (let i = 13; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    data.push({
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      visitors: Math.floor(Math.random() * 2000) + 1000,
      pageviews: Math.floor(Math.random() * 5000) + 2000,
    })
  }

  return data
}

export function getSignupsByPlan(): SignupMetric[] {
  return [
    { plan: "Free", signups: 3420 },
    { plan: "Pro", signups: 1280 },
    { plan: "Enterprise", signups: 450 },
  ]
}

export function getConversionByChannel(): ConversionMetric[] {
  return [
    { channel: "Organic", conversions: 4850, percentage: 52 },
    { channel: "Ads", conversions: 2800, percentage: 30 },
    { channel: "Social", conversions: 1680, percentage: 18 },
  ]
}

export function getKpiMetrics(): KpiMetric[] {
  return [
    {
      label: "Avg. Session Duration",
      value: "4m 32s",
      change: "+12.5%",
      trend: "up",
    },
    {
      label: "Active Users",
      value: "8,234",
      change: "+8.2%",
      trend: "up",
    },
    {
      label: "Bounce Rate",
      value: "42.3%",
      change: "-3.1%",
      trend: "down",
    },
  ]
}

// Mock post analytics
export function getPostAnalytics(postId: number) {
  // Generate consistent but different stats based on post ID
  const seed = postId * 137
  return {
    views: Math.floor((seed % 10000) + 1000),
    likes: Math.floor((seed % 500) + 50),
    ctr: ((seed % 15) + 2).toFixed(1) + "%",
  }
}
