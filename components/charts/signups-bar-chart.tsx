"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import type { SignupMetric } from "@/lib/types"

interface SignupsBarChartProps {
  data: SignupMetric[]
}

export function SignupsBarChart({ data }: SignupsBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
        <XAxis dataKey="plan" stroke="#fff" fontSize={12} />
        <YAxis stroke="#fff" fontSize={12} />
          <Tooltip
              cursor={{ fill: 'rgba(148,163,184,0.10)' }}
              contentStyle={{
                  backgroundColor: '#020617',
                  border: '1px solid #334155',
                  borderRadius: 8,
                  color: '#e5e7eb',
              }}
              labelStyle={{ color: '#e5e7eb' }}
              itemStyle={{ color: '#e5e7eb' }}
          />
        <Bar dataKey="signups" fill="#a78bfa" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
