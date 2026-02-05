
"use client";

import { useClient } from "@/src/shared/api/useClient";
import { UpdatePostForm } from "@/src/features/update-post/ui/UpdatePostForm";
import { Skeleton } from "@/src/shared/ui/skeleton";
import useSWR from "swr";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/src/shared/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useSessionStore } from "@/src/entities/session/model/session.store";
import { useEffect } from "react";

export default function PostEditPage() {
  const { id } = useParams<{ id: string }>();
  const client = useClient();
  const user = useSessionStore(state => state.user);
  const isAuthenticated = useSessionStore(state => state.isAuthenticated);
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
        router.replace("/login");
    }
  }, [isAuthenticated, router]);

  const { data: post, error, isLoading } = useSWR(["post", id], () =>
    client.getPostById(id)
  );

  if (error) {
      return <div className="p-10 text-center text-red-500">Failed to load post.</div>;
  }

  if (isLoading || !post) {
      return (
        <div className="container mx-auto py-10 max-w-2xl space-y-6">
             <Skeleton className="h-10 w-48 mb-6" />
             <Skeleton className="h-10 w-full" />
             <Skeleton className="h-10 w-full" />
             <Skeleton className="h-48 w-full" />
        </div>
      )
  }

  if (user?.id !== post.userId) {
      return (
          <div className="max-w-2xl mx-auto py-10 text-center">
              <h2 className="text-xl font-bold text-destructive">권한이 없습니다</h2>
              <p>자신의 게시글만 수정할 수 있습니다.</p>
              <Button asChild className="mt-4">
                  <Link href={`/posts/${id}`}>뒤로 가기</Link>
              </Button>
          </div>
      )
  }

  return (
    <div className="max-w-2xl mx-auto py-10">
      <div className="mb-6">
        <Button variant="ghost" asChild className="mb-4 pl-0 hover:bg-transparent">
            <Link href={`/posts/${id}`}>
                <ArrowLeft className="h-4 w-4" />
                게시글로 돌아가기
            </Link>
        </Button>
        <h1 className="text-3xl font-bold">게시글 수정</h1>
      </div>
      <UpdatePostForm post={post} />
    </div>
  );
}
