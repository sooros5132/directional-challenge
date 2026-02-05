import { Post } from "./../model/types";
import { Badge } from "@/src/shared/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/src/shared/ui/card";
import { format } from "date-fns";
import { categoryMap } from "../model/constants";

interface PostDetailProps {
  post: Post;
}

export function PostDetail({ post }: PostDetailProps) {
  return (
    <Card>
      <CardHeader>
        <Badge className="mb-2">
          {categoryMap[post.category] ?? post.category}
        </Badge>
        <CardTitle className="text-2xl">{post.title}</CardTitle>
        <CardDescription>
          작성자: {post.userId.slice(0, 8)} | 작성일:{" "}
          {format(new Date(post.createdAt), "yyyy년 M월 d일 HH시 mm분")}
        </CardDescription>
      </CardHeader>
      <CardContent className="whitespace-pre-wrap leading-relaxed">
        {post.body}
        <div className="flex justify-end gap-2 mt-4">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
