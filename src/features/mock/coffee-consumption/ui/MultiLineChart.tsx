"use client";

import React from "react";
import { CoffeeConsumptionResponse } from "@/src/shared/api/DirectionalClient";
import { useChartLegend } from "@/src/shared/hooks/useChartLegend";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface Props {
  data: CoffeeConsumptionResponse;
}

const COLORS = ["#2563eb", "#16a34a", "#db2777", "#ea580c", "#7c3aed"];

const CustomSquareDot = (props: any) => {
  const { cx, cy, stroke, strokeWidth } = props;
  return (
    <rect
      x={cx - 4}
      y={cy - 4}
      width={8}
      height={8}
      fill="white"
      stroke={stroke}
      strokeWidth={strokeWidth}
    />
  );
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;

    const teams = Array.from(
      new Set(payload.map((p: any) => p.name.split(" (")[0])),
    );

    return (
      <div className="bg-popover border-border border text-popover-foreground p-3 rounded shadow-md text-sm">
        <div className="font-bold mb-2">
          커피 섭취량: <span className="font-medium">{data.cups}잔</span>
        </div>
        <div className="flex flex-col gap-3">
          {teams.map((teamName: any) => {
            const bugs = data[`${teamName}_bugs`];
            const productivity = data[`${teamName}_productivity`];
            if (bugs === undefined && productivity === undefined) return null;

            return (
              <div
                key={teamName}
                className="border-t pt-2 first:border-t-0 first:pt-0"
              >
                <div className="font-semibold text-primary">{teamName}</div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-1">
                  <div>
                    버그: <span className="font-medium">{bugs}개</span>
                  </div>
                  <div>
                    생산성:{" "}
                    <span className="font-medium">{productivity}점</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
  return null;
};

const CustomLegend = ({
  payload,
  hiddenSeries,
  colorOverrides,
  handleItemClick,
  handleColorChange,
}: any) => {
  if (!payload) return null;

  return (
    <div className="flex flex-wrap justify-center gap-4 mt-4 text-sm">
      {payload.map((entry: any, index: number) => {
        const { value, color } = entry;
        const teamName = value.split(" (")[0];

        const isDashed = value.includes("(생산성)");
        const isSquare = isDashed;

        const isHidden = hiddenSeries.includes(value);
        const displayColor = colorOverrides[teamName] || color;

        return (
          <div
            key={`legend-${index}`}
            className={`flex items-center gap-1.5 cursor-pointer transition-opacity ${
              isHidden ? "opacity-50" : "opacity-100"
            }`}
            onClick={() => handleItemClick(value)}
          >
            <svg width="24" height="12" className="overflow-visible">
              <line
                x1="0"
                y1="6"
                x2="20"
                y2="6"
                stroke={displayColor}
                strokeWidth="2"
                strokeDasharray={isDashed ? "4 3" : undefined}
              />
              {isSquare ? (
                <rect
                  x="6"
                  y="3"
                  width="6"
                  height="6"
                  fill="white"
                  stroke={displayColor}
                  strokeWidth="2"
                />
              ) : (
                <circle
                  cx="10"
                  cy="6"
                  r="3"
                  fill="white"
                  stroke={displayColor}
                  strokeWidth="2"
                />
              )}
            </svg>
            <span style={{ color: displayColor }}>{value}</span>
            <input
              type="color"
              className="w-4 h-4 p-0 border-0 ml-1 bg-transparent cursor-pointer"
              value={displayColor}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => handleColorChange(teamName, e.target.value)}
            />
          </div>
        );
      })}
    </div>
  );
};

export function CoffeeConsumptionMultiLineChart({ data }: Props) {
  const processedData = React.useMemo(() => {
    if (!data.teams.length) return [];

    const map = new Map<number, any>();

    data.teams.forEach((team) => {
      team.series.forEach((point) => {
        if (!map.has(point.cups)) {
          map.set(point.cups, { cups: point.cups });
        }
        const entry = map.get(point.cups);
        entry[`${team.team}_bugs`] = point.bugs;
        entry[`${team.team}_productivity`] = point.productivity;
      });
    });

    return Array.from(map.values()).sort((a, b) => a.cups - b.cups);
  }, [data]);

  const { hiddenSeries, colorOverrides, handleItemClick, handleColorChange } =
    useChartLegend();

  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={processedData}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            type="number"
            dataKey="cups"
            name="커피 섭취량"
            unit="잔"
            axisLine={false}
            tickLine={false}
            tickMargin={10}
            domain={["dataMin", "dataMax"]}
          />
          <YAxis
            yAxisId="left"
            orientation="left"
            label={{
              value: "버그",
              angle: -90,
              position: "insideLeft",
              offset: 0,
              style: { textAnchor: "middle" },
            }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            label={{
              value: "생산성",
              angle: 90,
              position: "insideRight",
              offset: 0,
              style: { textAnchor: "middle" },
            }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ strokeDasharray: "3 3" }}
            shared={false}
          />
          <Legend
            content={
              <CustomLegend
                hiddenSeries={hiddenSeries}
                colorOverrides={colorOverrides}
                handleItemClick={handleItemClick}
                handleColorChange={handleColorChange}
              />
            }
          />

          {data.teams.flatMap((team, index) => {
            const baseColor = COLORS[index % COLORS.length];
            const color = colorOverrides[team.team] || baseColor;

            return [
              <Line
                key={`${team.team}-bugs`}
                name={`${team.team} (버그)`}
                type="monotone"
                dataKey={`${team.team}_bugs`}
                stroke={color}
                strokeWidth={2}
                dot={{ r: 4, fill: "white", strokeWidth: 2 }}
                activeDot={{ r: 6 }}
                yAxisId="left"
                connectNulls
                hide={hiddenSeries.includes(`${team.team} (버그)`)}
              />,
              <Line
                key={`${team.team}-productivity`}
                name={`${team.team} (생산성)`}
                type="monotone"
                dataKey={`${team.team}_productivity`}
                stroke={color}
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={<CustomSquareDot />}
                activeDot={{ r: 6 }}
                yAxisId="right"
                connectNulls
                hide={hiddenSeries.includes(`${team.team} (생산성)`)}
              />,
            ];
          })}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
