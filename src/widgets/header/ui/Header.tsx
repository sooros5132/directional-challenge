"use client";

import { useSessionStore } from "@/src/entities/session/model/session.store";
import { Button } from "@/src/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/src/shared/ui/dropdown-menu";
import { LogOut, ChevronDown, LogIn } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export function Header() {
  const { logout, user } = useSessionStore();
  const pathname = usePathname();
  const router = useRouter();

  const login = () => {
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="max-w-2xl mx-auto flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-bold sm:inline-block">Directional</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link
              href="/posts"
              className={
                pathname.startsWith("/posts")
                  ? "text-foreground"
                  : "text-foreground/60 transition-colors hover:text-foreground"
              }
            >
              게시판
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={`flex items-center space-x-1 ${pathname.startsWith("/mock") ? "text-foreground" : "text-foreground/60 transition-colors hover:text-foreground"}`}
                >
                  <span>Mock</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-auto whitespace-nowrap"
              >
                <DropdownMenuItem asChild>
                  <Link
                    href="/mock/top-coffee-brands"
                    className="flex items-center cursor-pointer"
                  >
                    Top Coffee Brands
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/mock/popular-snack-brands"
                    className="flex items-center cursor-pointer"
                  >
                    Popular Snack Brands
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/mock/weekly-mood-trend"
                    className="flex items-center cursor-pointer"
                  >
                    Weekly Mood Trend
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/mock/weekly-workout-trend"
                    className="flex items-center cursor-pointer"
                  >
                    Weekly Workout Trend
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/mock/coffee-consumption"
                    className="flex items-center cursor-pointer"
                  >
                    Coffee Consumption
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/mock/snack-impact"
                    className="flex items-center cursor-pointer"
                  >
                    Snack Impact
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </div>

        <div className="ml-auto flex items-center space-x-4">
          <div className="text-sm text-muted-foreground hidden md:block">
            {user?.email}
          </div>
          {user ? (
            <Button variant="ghost" size="icon" onClick={logout} title="Logout">
              <LogOut className="h-5 w-5" />
              <span className="sr-only">로그아웃</span>
            </Button>
          ) : (
            <Button variant="ghost" size="icon" onClick={login} title="Logout">
              <LogIn className="h-5 w-5" />
              <span className="sr-only">로그인</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
