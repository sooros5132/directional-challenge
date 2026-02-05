"use client";

import { Button } from "@/src/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/shared/ui/card";
import Link from "next/link";

export function HomeMenu() {
  return (
    <div className="max-w-2xl mx-auto py-10 space-y-8">
      <Card className="col-span-full bg-primary text-primary-foreground">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center">게시판</CardTitle>
        </CardHeader>
        <CardContent>
          <Button
            asChild
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
          >
            <Link href="/posts">게시판으로 이동</Link>
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl flex items-center">Mock</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div>
              <Link className="hover:underline" href="/mock/top-coffee-brands">
                - Top Coffee Brands (바, 도넛 차트)
              </Link>
            </div>
            <div>
              <Link
                className="hover:underline"
                href="/mock/popular-snack-brands"
              >
                - Popular Snack Brands (바, 도넛 차트)
              </Link>
            </div>
            <div>
              <Link className="hover:underline" href="/mock/weekly-mood-trend">
                - Weekly Mood Trend (스택형 바, 면적 차트)
              </Link>
            </div>
            <div>
              <Link
                className="hover:underline"
                href="/mock/weekly-workout-trend"
              >
                - Weekly Workout Trend (스택형 바, 면적 차트)
              </Link>
            </div>
            <div>
              <Link className="hover:underline" href="/mock/coffee-consumption">
                - Coffee Consumption (멀티라인 차트)
              </Link>
            </div>
            <div>
              <Link className="hover:underline" href="/mock/snack-impact">
                - Snack Impact (멀티라인 차트)
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
      <div></div>
    </div>
  );
}
