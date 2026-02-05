import { PopularSnackBrandsResponse } from "@/src/shared/api/DirectionalClient";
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
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

export function PopularSnackBrandsBarChart({
  data,
}: {
  data: PopularSnackBrandsResponse;
}) {
  const { hiddenSeries, colorOverrides, handleItemClick, handleColorChange } =
    useChartLegend();

  const charColors = useMemo(() => {
    return data.reduce(
      (acc, item, index) => {
        acc[item.name] = `var(--chart-${(index % 5) + 1})`;
        return acc;
      },
      {} as Record<string, string>,
    );
  }, [data]);

  const chartConfig = useMemo(() => {
    return data.reduce(
      (acc, item) => {
        return {
          ...acc,
          [item.name]: {
            label: item.name,
            color: colorOverrides[item.name] ?? charColors[item.name],
          },
        };
      },
      {
        share: {
          label: "share",
        },
      } as ChartConfig,
    );
  }, [data, colorOverrides, charColors]);

  const chartData = useMemo(() => {
    return data
      .filter((item) => !hiddenSeries.includes(item.name))
      .map((item) => ({
        name: item.name,
        share: item.share,
        fill: colorOverrides[item.name] ?? charColors[item.name],
      }));
  }, [data, hiddenSeries, colorOverrides, charColors]);

  const legendPayload = useMemo(() => {
    return data.map((item) => {
      const isHidden = hiddenSeries.includes(item.name);
      return {
        value: item.name,
        type: "square" as const,
        color: colorOverrides[item.name] ?? charColors[item.name],
        inactive: isHidden,
      };
    });
  }, [data, hiddenSeries, colorOverrides, charColors]);

  return (
    <ChartContainer config={chartConfig}>
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="name"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel nameKey="name" />}
        />
        <ChartLegend
          payload={legendPayload}
          content={
            <ChartLegendContent
              nameKey="name"
              onItemClick={handleItemClick}
              onItemColorChange={handleColorChange}
            />
          }
        />
        <Bar dataKey="share" radius={8} />
      </BarChart>
    </ChartContainer>
  );
}
