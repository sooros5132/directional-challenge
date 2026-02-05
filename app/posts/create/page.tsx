
"use client";

import { CreatePostForm } from "@/src/features/create-post/ui/CreatePostForm";
import { Button } from "@/src/shared/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function PostCreatePage() {
  return (
    <div className="max-w-2xl mx-auto py-10">
      <div className="mb-6">
        <Button variant="ghost" asChild className="mb-4 pl-0 hover:bg-transparent">
            <Link href="/posts">
                <ArrowLeft className="h-4 w-4" />
                목록으로
            </Link>
        </Button>
        <h1 className="text-3xl font-bold">새 게시글 작성</h1>
      </div>
      <CreatePostForm />
    </div>
  );
}
