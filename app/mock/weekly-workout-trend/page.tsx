"use client";

import { WeeklyWorkoutTrendStackedAreaChart } from "@/src/features/mock/weekly-workout-trend/ui/StackedAreaChart";
import { WeeklyWorkoutTrendStackedBarChart } from "@/src/features/mock/weekly-workout-trend/ui/StackedBarChart";
import { useClient } from "@/src/shared/api/useClient";
import { Button } from "@/src/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/shared/ui/card";
import Link from "next/link";
import useSWR from "swr";

export default function WeeklyWorkoutTrendPage() {
  const client = useClient();

  const { data, error, isLoading } = useSWR("mock-weekly-workout-trend", () =>
    client.getMockWeeklyWorkoutTrend(),
  );

  if (error) {
    return (
      <div className="container mx-auto py-10">
        <div className="text-red-500">
          Failed to load mock data: {error.message || "Unknown error"}
        </div>
        <Button asChild className="mt-4" variant="outline">
          <Link href="/">목록으로</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-10">
      <Card className="flex flex-col">
        <CardHeader className="items-center pb-0">
          <CardTitle className="font-bold capitalize">
            Weekly Workout Trend
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 pb-0 space-y-10">
          {!data || isLoading ? (
            <div className="h-96 bg-muted rounded w-full animate-pulse"></div>
          ) : (
            <>
              <WeeklyWorkoutTrendStackedBarChart data={data} />
              <WeeklyWorkoutTrendStackedAreaChart data={data} />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
