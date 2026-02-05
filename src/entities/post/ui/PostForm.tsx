"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Button } from "@/src/shared/ui/button";
import { Input } from "@/src/shared/ui/input";
import { Textarea } from "@/src/shared/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/shared/ui/select";
import { Category } from "@/src/shared/api/DirectionalClient";
import { Label } from "@/src/shared/ui/label";
import { Spinner } from "@/src/shared/ui/spinner";
import { categoryMap } from "../model/constants";

export interface PostFormData {
  title: string;
  body: string;
  category: Category;
  tags: string[];
}

interface PostFormProps {
  initialData?: PostFormData;
  onSubmit: (data: PostFormData) => Promise<void>;
  submitLabel?: string;
  loading?: boolean;
}

export function PostForm({
  initialData = {
    title: "",
    body: "",
    category: "FREE",
    tags: [],
  },
  onSubmit,
  submitLabel = "Submit",
  loading = false,
}: PostFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<PostFormData>(initialData);
  const [tagInput, setTagInput] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  const handleAddTag = () => {
    if (!tagInput.trim()) return;
    if (formData.tags.length >= 5) {
      toast.error("태그는 최대 5개까지 가능합니다.");
      return;
    }
    if (tagInput.length > 24) {
      toast.error("태그는 24자 이내여야 합니다.");
      return;
    }
    setFormData((prev) => ({
      ...prev,
      tags: [...new Set([...prev.tags, tagInput.trim()])],
    }));
    setTagInput("");
  };

  const removeTag = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index),
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="space-y-2">
        <Label htmlFor="category">카테고리</Label>
        <Select
          value={formData.category}
          onValueChange={(val: Category) =>
            setFormData({ ...formData, category: val })
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="NOTICE">{categoryMap["NOTICE"]}</SelectItem>
            <SelectItem value="QNA">{categoryMap["QNA"]}</SelectItem>
            <SelectItem value="FREE">{categoryMap["FREE"]}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="title">제목</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          maxLength={80}
          required
        />
        <div className="text-xs text-right text-muted-foreground">
          {formData.title.length}/80
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="body">내용</Label>
        <Textarea
          id="body"
          value={formData.body}
          onChange={(e) => setFormData({ ...formData, body: e.target.value })}
          maxLength={2000}
          className="min-h-[200px]"
          required
        />
        <div className="text-xs text-right text-muted-foreground">
          {formData.body.length}/2000
        </div>
      </div>

      <div className="space-y-2">
        <Label>태그 (최대 5개)</Label>
        <div className="flex gap-2">
          <Input
            className="text-sm"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddTag();
              }
            }}
            placeholder="추가할 태그를 입력하고 엔터를 눌러보세요"
          />
          <Button type="button" onClick={handleAddTag} variant="secondary">
            추가
          </Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {formData.tags.map((tag, index) => (
            <div
              key={index}
              className="bg-secondary text-secondary-foreground px-2 py-1 rounded-md text-sm flex items-center gap-1"
            >
              {tag}
              <button
                type="button"
                onClick={() => removeTag(index)}
                className="hover:text-destructive"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={loading}
        >
          취소
        </Button>
        <Button type="submit" disabled={loading}>
          {loading && <Spinner className="h-4 w-4 mr-2" />}
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
