// Type definitions for JSONPlaceholder API and mock data

export interface Post {
  userId: number
  id: number
  title: string
  body: string
}

export interface User {
  id: number
  name: string
  username: string
  email: string
  address: {
    street: string
    suite: string
    city: string
    zipcode: string
    geo: {
      lat: string
      lng: string
    }
  }
  phone: string
  website: string
  company: {
    name: string
    catchPhrase: string
    bs: string
  }
}

export interface Comment {
  postId: number
  id: number
  name: string
  email: string
  body: string
}

// Mock metrics types
export interface TrafficPoint {
  date: string
  visitors: number
  pageviews: number
}

export interface SignupMetric {
  plan: string
  signups: number
}

export interface ConversionMetric {
  channel: string
  conversions: number
  percentage: number
}

export interface KpiMetric {
  label: string
  value: string | number
  change?: string
  trend?: "up" | "down"
}
