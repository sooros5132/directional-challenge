"use client";

import { useClient } from "@/src/shared/api/useClient";
import { Post } from "@/src/shared/api/DirectionalClient";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { PostForm, PostFormData } from "@/src/entities/post/ui/PostForm";

interface UpdatePostFormProps {
  post: Post;
}

export function UpdatePostForm({ post }: UpdatePostFormProps) {
  const client = useClient();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: PostFormData) => {
    setLoading(true);
    try {
      await client.patchPostById(post.id, data);
      router.push(`/posts/${post.id}`);
    } catch (error: any) {
      toast.error(error?.message ?? "게시글 수정 실패");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PostForm
      initialData={{
        title: post.title,
        body: post.body,
        category: post.category,
        tags: post.tags,
      }}
      onSubmit={handleSubmit}
      loading={loading}
      submitLabel="수정하기"
    />
  );
}
