import { TopCoffeeBrandsResponse } from "@/src/shared/api/DirectionalClient";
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

export function TopCoffeeBrandsBarChart({
  data,
}: {
  data: TopCoffeeBrandsResponse;
}) {
  const { hiddenSeries, colorOverrides, handleItemClick, handleColorChange } =
    useChartLegend();

  const charColors = useMemo(() => {
    return data.reduce(
      (acc, item, index) => {
        acc[item.brand] = `var(--chart-${(index % 5) + 1})`;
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
          [item.brand]: {
            label: item.brand,
            color: colorOverrides[item.brand] ?? charColors[item.brand],
          },
        };
      },
      {
        popularity: {
          label: "Popularity",
        },
      } as ChartConfig,
    );
  }, [data, colorOverrides, charColors]);

  const chartData = useMemo(() => {
    return data
      .filter((item) => !hiddenSeries.includes(item.brand))
      .map((item) => ({
        brand: item.brand,
        popularity: item.popularity,
        fill: colorOverrides[item.brand] ?? charColors[item.brand],
      }));
  }, [data, hiddenSeries, colorOverrides, charColors]);

  const legendPayload = useMemo(() => {
    return data.map((item) => {
      const isHidden = hiddenSeries.includes(item.brand);
      return {
        value: item.brand,
        type: "square" as const,
        color: colorOverrides[item.brand] ?? charColors[item.brand],
        inactive: isHidden,
      };
    });
  }, [data, hiddenSeries, colorOverrides, charColors]);

  return (
    <ChartContainer config={chartConfig}>
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="brand"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel nameKey="brand" />}
        />
        <ChartLegend
          payload={legendPayload}
          content={
            <ChartLegendContent
              nameKey="brand"
              onItemClick={handleItemClick}
              onItemColorChange={handleColorChange}
            />
          }
        />
        <Bar dataKey="popularity" radius={8} />
      </BarChart>
    </ChartContainer>
  );
}
