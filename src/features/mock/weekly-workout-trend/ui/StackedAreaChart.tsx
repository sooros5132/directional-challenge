"use client";

import { WeeklyWorkoutTrendResponse } from "@/src/shared/api/DirectionalClient";
import { useChartLegend } from "@/src/shared/hooks/useChartLegend";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/src/shared/ui/chart";
import { useMemo } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

const seriesKeys = ["running", "cycling", "stretching"] as const;
const seriesConfig = {
  running: { label: "Running", color: "var(--chart-1)" },
  cycling: { label: "Cycling", color: "var(--chart-2)" },
  stretching: { label: "Stretching", color: "var(--chart-3)" },
};

export function WeeklyWorkoutTrendStackedAreaChart({
  data,
}: {
  data: WeeklyWorkoutTrendResponse;
}) {
  const { hiddenSeries, colorOverrides, handleItemClick, handleColorChange } =
    useChartLegend();

  const chartConfig = useMemo(() => {
    return seriesKeys.reduce((acc, key) => {
      return {
        ...acc,
        [key]: {
          label: seriesConfig[key].label,
          color: colorOverrides[key] || seriesConfig[key].color,
        },
      };
    }, {} as ChartConfig);
  }, [colorOverrides]);

  const legendPayload = useMemo(() => {
    return seriesKeys.map((key) => {
      const isHidden = hiddenSeries.includes(key);
      return {
        value: key,
        type: "square" as const,
        color: colorOverrides[key] || seriesConfig[key].color,
        inactive: isHidden,
        payload: {
          value: seriesConfig[key].label,
          strokeDasharray: 0,
        },
      };
    });
  }, [hiddenSeries, colorOverrides]);

  return (
    <ChartContainer config={chartConfig}>
      <AreaChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="week"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(5)}
        />
        <YAxis tickFormatter={(value) => `${value}%`} />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <ChartLegend
          payload={legendPayload}
          content={
            <ChartLegendContent
              nameKey="value"
              onItemClick={handleItemClick}
              onItemColorChange={handleColorChange}
            />
          }
        />
        {seriesKeys.map(
          (key) =>
            !hiddenSeries.includes(key) && (
              <Area
                key={key}
                dataKey={key}
                type="monotone"
                stackId="1"
                stroke={colorOverrides[key] || seriesConfig[key].color}
                fill={colorOverrides[key] || seriesConfig[key].color}
              />
            ),
        )}
      </AreaChart>
    </ChartContainer>
  );
}
