"use client";

import { WeeklyMoodTrendStackedAreaChart } from "@/src/features/mock/weekly-mood-trend/ui/StackedAreaChart";
import { WeeklyMoodTrendStackedBarChart } from "@/src/features/mock/weekly-mood-trend/ui/StackedBarChart";
import { WeeklyMoodTrendResponse } from "@/src/shared/api/DirectionalClient";
import { useClient } from "@/src/shared/api/useClient";
import { Button } from "@/src/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/shared/ui/card";
import Link from "next/link";
import useSWR from "swr";

export default function WeeklyMoodTrendPage() {
  const client = useClient();

  const { data, error, isLoading } = useSWR("mock-weekly-mood-trend", () =>
    client.getMockWeeklyMoodTrend(),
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
            Weekly Mood Trend
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 pb-0 space-y-10">
          {!data || isLoading ? (
            <div className="h-96 bg-muted rounded w-full animate-pulse"></div>
          ) : (
            <>
              <WeeklyMoodTrendStackedBarChart
                data={data as unknown as WeeklyMoodTrendResponse}
              />
              <WeeklyMoodTrendStackedAreaChart
                data={data as unknown as WeeklyMoodTrendResponse}
              />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
