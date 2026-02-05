
"use client";

import { useClient } from "@/src/shared/api/useClient";
import { PostDetailWidget } from "@/src/widgets/post-detail/ui/PostDetailWidget";
import { Skeleton } from "@/src/shared/ui/skeleton";
import useSWR from "swr";
import { useParams } from "next/navigation";

export default function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const client = useClient();

  const { data: post, error, isLoading } = useSWR(["post", id], () =>
    client.getPostById(id)
  );

  if (error) {
      return <div className="p-10 text-center text-red-500">게시글을 불러오지 못했습니다.</div>;
  }

  if (isLoading || !post) {
      return (
        <div className="max-w-2xl mx-auto py-10 space-y-6">
             <div className="flex justify-between">
                <Skeleton className="h-10 w-24" />
                <div className="flex gap-2">
                    <Skeleton className="h-9 w-20" />
                    <Skeleton className="h-9 w-20" />
                </div>
             </div>
             <Skeleton className="h-[300px] w-full" />
        </div>
      )
  }

  return (
    <div className="max-w-2xl mx-auto py-10">
      <PostDetailWidget post={post} />
    </div>
  );
}
