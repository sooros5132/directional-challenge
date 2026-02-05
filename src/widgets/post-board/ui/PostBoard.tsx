"use client";

import { PostFilter } from "@/src/features/filter-posts/ui/PostFilter";
import { PostListTable } from "@/src/features/post-list/ui/PostListTable";
import { Category } from "@/src/shared/api/DirectionalClient";
import { useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Button } from "@/src/shared/ui/button";
import Link from "next/link";
import { Plus } from "lucide-react";

export function PostBoard() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initSearch = searchParams.get("search") || "";
  const initCategory = (searchParams.get("category") as Category) || "ALL";

  const [inputValue, setInputValue] = useState(initSearch);
  const [category, setCategory] = useState<Category | "ALL">(initCategory);

  const updateUrl = (newSearch: string, newCategory: Category | "ALL") => {
    const params = new URLSearchParams();
    if (newSearch) params.set("search", newSearch);
    if (newCategory !== "ALL") params.set("category", newCategory);
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleInputChange = (val: string) => {
    setInputValue(val);
  };

  const handleSearchSubmit = () => {
    updateUrl(inputValue, category);
  };

  const handleCategoryChange = (val: Category | "ALL") => {
    setCategory(val);
    updateUrl(inputValue, val);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">게시판</h1>
        <Button asChild>
          <Link href="/posts/create">
            <Plus className="h-4 w-4" /> 새 게시글
          </Link>
        </Button>
      </div>

      <PostFilter
        inputValue={inputValue}
        onInputChange={handleInputChange}
        onSearch={handleSearchSubmit}
        category={category}
        onCategoryChange={handleCategoryChange}
      />
      <PostListTable
        search={initSearch}
        category={category === "ALL" ? undefined : category}
      />
    </div>
  );
}
