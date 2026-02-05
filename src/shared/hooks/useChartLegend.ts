"use client";

import { useState } from "react";

export function useChartLegend() {
  const [hiddenSeries, setHiddenSeries] = useState<string[]>([]);
  const [colorOverrides, setColorOverrides] = useState<Record<string, string>>(
    {},
  );

  const handleItemClick = (value: string) => {
    setHiddenSeries((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value],
    );
  };

  const handleColorChange = (value: string, color: string) => {
    setColorOverrides((prev) => ({ ...prev, [value]: color }));
  };

  return {
    hiddenSeries,
    colorOverrides,
    handleItemClick,
    handleColorChange,
  };
}
