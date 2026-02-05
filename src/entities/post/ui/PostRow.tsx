
import { Post } from "./../model/types";
import { Badge } from "@/src/shared/ui/badge";
import { TableCell, TableRow } from "@/src/shared/ui/table";
import Link from "next/link";
import { format } from "date-fns";

interface PostRowProps {
  post: Post;
}

export function PostRow({ post }: PostRowProps) {
  return (
    <TableRow>
      <TableCell className="font-medium">
        <Link href={`/posts/${post.id}`} className="hover:underline">
          {post.title}
        </Link>
      </TableCell>
      <TableCell>
        <Badge variant="outline">{post.category}</Badge>
      </TableCell>
      <TableCell>
        <div className="flex gap-1 flex-wrap">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </TableCell>
      <TableCell className="text-right text-muted-foreground text-sm">
        {format(new Date(post.createdAt), "yyyy-MM-dd HH:mm")}
      </TableCell>
    </TableRow>
  );
}
