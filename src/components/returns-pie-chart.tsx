"use client"

import * as React from "react"
import { Pie, PieChart, ResponsiveContainer, Cell, Legend } from "recharts"

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { formatCurrency } from "@/lib/utils"

const chartConfig = {
  principal: {
    label: "Principal",
    color: "hsl(var(--chart-1))",
  },
  interest: {
    label: "Interest",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

interface ReturnsPieChartProps {
  principal: number
  interest: number
}

export function ReturnsPieChart({ principal, interest }: ReturnsPieChartProps) {
  const chartData = [
    { name: "principal", value: principal, fill: "hsl(var(--chart-1))" },
    { name: "interest", value: interest, fill: "hsl(var(--chart-2))" },
  ]
  const totalValue = principal + interest

  return (
    <div className="relative w-full h-80">
      <ChartContainer
        config={chartConfig}
        className="mx-auto aspect-square h-full"
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius="60%"
              strokeWidth={5}
              labelLine={false}
            >
              {chartData.map((entry) => (
                <Cell key={`cell-${entry.name}`} fill={entry.fill} />
              ))}
            </Pie>
            <Legend
              content={({ payload }) => {
                return (
                  <ul className="flex flex-col space-y-1">
                    {payload?.map((entry, index) => (
                      <li
                        key={`item-${index}`}
                        className="flex items-center space-x-2 text-sm"
                      >
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: entry.color }}
                        />
                        <span className="text-muted-foreground">{entry.value}</span>
                        <span>{formatCurrency(entry.payload.value)}</span>
                      </li>
                    ))}
                  </ul>
                )
              }}
              verticalAlign="bottom"
              align="center"
              wrapperStyle={{paddingTop: "20px"}}
            />
          </PieChart>
        </ResponsiveContainer>
      </ChartContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
         <p className="text-xs text-muted-foreground">Maturity Amount</p>
         <p className="text-2xl font-bold font-headline text-primary">
          {formatCurrency(totalValue)}
        </p>
      </div>
    </div>
  )
}
