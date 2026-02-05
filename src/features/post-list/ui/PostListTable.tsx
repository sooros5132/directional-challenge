"use client";

import useSWRInfinite from "swr/infinite";
import { useClient } from "@/src/shared/api/useClient";
import {
  Category,
  Post,
  PostListResponse,
  PostSelectRequest,
  SortField,
  SortOrder,
} from "@/src/shared/api/DirectionalClient";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  SortingState,
  VisibilityState,
} from "@tanstack/react-table";
import { Button } from "@/src/shared/ui/button";
import { Badge } from "@/src/shared/ui/badge";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/src/shared/ui/dropdown-menu";
import { useState, useMemo, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { format } from "date-fns";
import { ArrowUpDown, ChevronDown, Eye } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/shared/ui/table";
import { cn } from "@/src/shared/lib/utils";
import { useRouter } from "next/navigation";
import { Spinner } from "@/src/shared/ui/spinner";
import { categoryMap } from "@/src/entities/post/model/constants";

interface PostListTableProps {
  search?: string;
  category?: Category;
}

const columnNames = {
  title: "제목",
  category: "카테고리",
  tags: "태그",
  createdAt: "작성일",
};

export function PostListTable({ search, category }: PostListTableProps) {
  const client = useClient();
  const router = useRouter();
  const { ref, inView } = useInView();

  const [sorting, setSorting] = useState<SortingState>([]);

  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  const sortParams = useMemo(() => {
    if (sorting.length === 0) return {};
    const sort = sorting[0];
    return {
      sort: sort.id as SortField,
      order: (sort.desc ? "desc" : "asc") as SortOrder,
    };
  }, [sorting]);

  const getKey = (pageIndex: number, previousPageData: PostListResponse) => {
    if (previousPageData && !previousPageData.nextCursor) return null;

    if (pageIndex === 0) {
      return [
        "posts",
        search,
        category,
        sortParams.sort,
        sortParams.order,
        null,
      ];
    }

    return [
      "posts",
      search,
      category,
      sortParams.sort,
      sortParams.order,
      previousPageData.nextCursor,
    ];
  };

  const { data, error, size, setSize, isLoading, isValidating } =
    useSWRInfinite(
      getKey,
      ([, search, category, sort, order, nextCursor]) => {
        const params = { limit: 10 } as PostSelectRequest;
        if (search) params.search = search;
        if (category) params.category = category as Category;
        if (sort) params.sort = sort as SortField;
        if (order) params.order = order as SortOrder;
        if (nextCursor) params.nextCursor = nextCursor;
        return client.getPosts(params);
      },
      {
        revalidateAll: false,
        revalidateFirstPage: true,
        persistSize: false,
        parallel: false,
        revalidateIfStale: true,
        revalidateOnFocus: false,
      },
    );

  const posts = useMemo(() => {
    return data ? data.flatMap((page) => page.items) : [];
  }, [data]);

  useEffect(() => {
    if (
      inView &&
      !isLoading &&
      !isValidating &&
      data &&
      data[data.length - 1]?.nextCursor
    ) {
      setSize(size + 1);
    }
  }, [inView, isLoading, isValidating, setSize, size, data]);

  const columns: ColumnDef<Post>[] = [
    {
      accessorKey: "title",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            제목
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        return (
          <div
            className="font-medium block truncate max-w-[280px]"
            title={row.getValue("title")}
          >
            {row.getValue("title")}
          </div>
        );
      },
      enableResizing: true,
    },
    {
      accessorKey: "category",
      header: "카테고리",
      cell: ({ row }) => (
        <Badge variant="outline">
          {categoryMap[row.getValue("category") as Category] ??
            row.getValue("category")}
        </Badge>
      ),
      enableResizing: true,
    },
    {
      accessorKey: "tags",
      header: "태그",
      cell: ({ row }) => (
        <div className="flex gap-1 flex-wrap">
          {(row.getValue("tags") as string[]).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      ),
      enableResizing: true,
    },
    {
      accessorKey: "createdAt",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            작성일
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => (
        <div className="text-muted-foreground text-sm">
          {format(new Date(row.getValue("createdAt")), "yyyy-MM-dd HH:mm")}
        </div>
      ),
      enableResizing: true,
    },
  ];

  const table = useReactTable({
    data: posts,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    columnResizeMode: "onChange",
    state: {
      sorting,
      columnVisibility,
    },
    manualSorting: true, // 서버 사이드 정렬
  });

  if (error)
    return (
      <div className="p-4 text-red-500">게시글을 불러오는데 실패했습니다.</div>
    );

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-auto">
              <Eye className="h-4 w-4" />
              컬럼
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {columnNames[column.id as keyof typeof columnNames]}
                  </DropdownMenuCheckboxItem>
                );
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="rounded-md border overflow-hidden">
        <Table className="relative" style={{ width: table.getTotalSize() }}>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead
                      key={header.id}
                      colSpan={header.colSpan}
                      style={{ width: header.getSize() }}
                      className="relative group"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                      {header.column.getCanResize() && (
                        <div
                          onMouseDown={header.getResizeHandler()}
                          onTouchStart={header.getResizeHandler()}
                          className={cn(
                            "absolute right-0 top-0 h-full w-1 cursor-col-resize touch-none select-none bg-border opacity-0 group-hover:opacity-100",
                            header.column.getIsResizing() &&
                              "bg-primary opacity-100 is-resizing",
                          )}
                        />
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {posts.length === 0 && !isLoading ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  게시글이 없습니다.
                </TableCell>
              </TableRow>
            ) : (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className="cursor-pointer"
                  onClick={() => router.push(`/posts/${row.original.id}`)}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      style={{ width: cell.column.getSize() }}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
            {(isLoading || isValidating) && (
              <TableRow>
                <TableCell colSpan={columns.length}>
                  <div className="py-6 flex items-center justify-center gap-2 text-muted-foreground animate-pulse">
                    <Spinner className="w-6 h-6" />
                    불러오는 중
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* 무한 스크롤 트리거 */}
      <div ref={ref} className="h-4 w-full" />
    </div>
  );
}
