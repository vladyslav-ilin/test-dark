"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"
import type { ConversionMetric } from "@/lib/types"

interface ConversionPieChartProps {
  data: ConversionMetric[]
}

const COLORS = ["#38bdf8", "#10b981", "#a78bfa"]

export function ConversionPieChart({ data }: ConversionPieChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ channel, percentage }) => `${channel} ${percentage}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="conversions"
        >
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
          <Tooltip
              contentStyle={{
                  backgroundColor: '#020617',
                  borderRadius: 8,
                  border: '1px solid #334155',
                  color: '#e5e7eb',
                  boxShadow: '0 12px 40px rgba(0,0,0,0.55)',
              }}
              labelStyle={{ color: '#e5e7eb' }}
              itemStyle={{ color: '#e5e7eb' }}
          />
        <Legend wrapperStyle={{ color: "#fff" }} />
      </PieChart>
    </ResponsiveContainer>
  )
}
