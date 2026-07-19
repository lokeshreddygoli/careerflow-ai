"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { getSalaryInsights } from "@/data/jobs";
import { formatSalary } from "@/lib/utils";

const COLORS = ["#2563EB", "#7C3AED", "#10B981", "#F59E0B", "#3B82F6", "#8B5CF6", "#059669", "#D97706"];

export function SalaryInsightsChart() {
  const data = getSalaryInsights().map((d) => ({
    ...d,
    label: d.category.length > 10 ? `${d.category.slice(0, 9)}…` : d.category,
  }));

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: "currentColor" }}
            className="text-muted-foreground"
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
            tick={{ fontSize: 11, fill: "currentColor" }}
            className="text-muted-foreground"
            axisLine={false}
            tickLine={false}
            width={48}
          />
          <Tooltip
            cursor={{ fill: "rgba(37,99,235,0.06)" }}
            content={({ active, payload }) => {
              if (!active || !payload?.[0]) return null;
              const item = payload[0].payload as {
                category: string;
                avgSalary: number;
              };
              return (
                <div className="rounded-xl border border-border bg-card px-3 py-2 text-sm shadow-soft">
                  <p className="font-medium">{item.category}</p>
                  <p className="text-muted-foreground">
                    Avg {formatSalary(item.avgSalary * 0.85, item.avgSalary * 1.15)}
                  </p>
                </div>
              );
            }}
          />
          <Bar dataKey="avgSalary" radius={[8, 8, 0, 0]} maxBarSize={36}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
