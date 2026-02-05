"use client";

import { Input } from "@/src/shared/ui/input";
import { Button } from "@/src/shared/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/shared/ui/select";
import { Category } from "@/src/shared/api/DirectionalClient";
import { categoryMap } from "@/src/entities/post/model/constants";

export function PostFilter({
  inputValue,
  onInputChange,
  onSearch,
  category,
  onCategoryChange,
}: {
  inputValue: string;
  onInputChange: (value: string) => void;
  onSearch: () => void;
  category: Category | "ALL";
  onCategoryChange: (value: Category | "ALL") => void;
}) {
  return (
    <div className="flex gap-4 items-center">
      <div className="w-[180px]">
        <Select
          value={category}
          onValueChange={(val) => onCategoryChange(val as Category | "ALL")}
        >
          <SelectTrigger>
            <SelectValue placeholder="카테고리" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">{categoryMap["ALL"]}</SelectItem>
            <SelectItem value="NOTICE">{categoryMap["NOTICE"]}</SelectItem>
            <SelectItem value="QNA">{categoryMap["QNA"]}</SelectItem>
            <SelectItem value="FREE">{categoryMap["FREE"]}</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex-1 flex gap-2">
        <Input
          placeholder="검색"
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") onSearch();
          }}
        />
        <Button onClick={onSearch} variant="secondary">
          검색
        </Button>
      </div>
    </div>
  );
}
