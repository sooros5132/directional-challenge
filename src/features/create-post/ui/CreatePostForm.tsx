"use client";

import { useClient } from "@/src/shared/api/useClient";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useSessionStore } from "@/src/entities/session/model/session.store";
import { PostForm, PostFormData } from "@/src/entities/post/ui/PostForm";

export function CreatePostForm() {
  const client = useClient();
  const router = useRouter();
  const isAuthenticated = useSessionStore((state) => state.isAuthenticated);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

  const handleSubmit = async (data: PostFormData) => {
    setLoading(true);
    try {
      const response = await client.postPosts(data);
      if (response?.id) {
        router.push(`/posts/${response.id}`);
      } else {
        router.push(`/posts`);
      }
    } catch (error: any) {
      toast.error(error?.message ?? "게시글 작성 실패");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PostForm
      onSubmit={handleSubmit}
      loading={loading}
      submitLabel="작성하기"
    />
  );
}
