"use client";

import { TopCoffeeBrandsBarChart } from "@/src/features/mock/top-coffee-brands/ui/BarChart";
import { TopCoffeeBrandsPieChart } from "@/src/features/mock/top-coffee-brands/ui/PieChart";
import { useClient } from "@/src/shared/api/useClient";
import { Button } from "@/src/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/shared/ui/card";
import Link from "next/link";
import useSWR from "swr";

export default function TopCoffeeBrandsPage() {
  const client = useClient();

  const { data, error, isLoading } = useSWR("mock-top-coffee-brands", () =>
    client.getMockTopCoffeeBrands(),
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
            Top Coffee Brands
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 pb-0 space-y-10">
          {!data || isLoading ? (
            <div className="h-96 bg-muted rounded w-full animate-pulse"></div>
          ) : (
            <>
              <TopCoffeeBrandsPieChart data={data} />
              <TopCoffeeBrandsBarChart data={data} />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
