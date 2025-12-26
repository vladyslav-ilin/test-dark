"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import type { TrafficPoint } from "@/lib/types"

interface TrafficLineChartProps {
  data: TrafficPoint[]
}

export function TrafficLineChart({ data }: TrafficLineChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
        <XAxis dataKey="date" stroke="#fff" fontSize={12} />
        <YAxis stroke="#fff" fontSize={12} />
        <Tooltip
          contentStyle={{
            backgroundColor: "#171717",
            border: "1px solid #404040",
            borderRadius: "8px",
            color: "#fff",
          }}
        />
        <Legend wrapperStyle={{ color: "#fff" }} />
        <Line type="monotone" dataKey="visitors" stroke="#38bdf8" strokeWidth={2} dot={false} name="Visitors" />
        <Line type="monotone" dataKey="pageviews" stroke="#10b981" strokeWidth={2} dot={false} name="Pageviews" />
      </LineChart>
    </ResponsiveContainer>
  )
}
