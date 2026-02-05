
"use client";

import { PostDetail } from "@/src/entities/post/ui/PostDetail";
import { DeletePostButton } from "@/src/features/delete-post/ui/DeletePostButton";
import { Post } from "@/src/entities/post/model/types";
import { Button } from "@/src/shared/ui/button";
import { Edit, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useSessionStore } from "@/src/entities/session/model/session.store";

interface PostDetailWidgetProps {
  post: Post;
}

export function PostDetailWidget({ post }: PostDetailWidgetProps) {
    const user = useSessionStore(state => state.user);
    const isOwner = user?.id === post.userId;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <Button variant="ghost" asChild>
          <Link href="/posts">
            <ArrowLeft className="h-4 w-4" />
            목록으로
          </Link>
        </Button>
        {isOwner && (
            <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild>
                <Link href={`/posts/${post.id}/edit`}>
                <Edit className="h-4 w-4 mr-2" />
                수정
                </Link>
            </Button>
            <DeletePostButton postId={post.id} />
            </div>
        )}
      </div>
      <PostDetail post={post} />
    </div>
  );
}
