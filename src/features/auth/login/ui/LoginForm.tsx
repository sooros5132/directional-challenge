"use client";

import { useClient } from "@/src/shared/api/useClient";
import { useSessionStore } from "@/src/entities/session/model/session.store";
import { Button } from "@/src/shared/ui/button";
import { Input } from "@/src/shared/ui/input";
import { Label } from "@/src/shared/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/shared/ui/card";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Spinner } from "@/src/shared/ui/spinner";

export function LoginForm() {
  const client = useClient();
  const setSession = useSessionStore((state) => state.setSession);
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnUrl = searchParams.get("returnUrl") || "/";

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: process.env.NEXT_PUBLIC_EMAIL ?? "",
    password: process.env.NEXT_PUBLIC_PASSWORD ?? "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await client.postAuthLogin(formData);
      setSession({
        accessToken: response.token,
        user: response.user,
        isAuthenticated: true,
      });
      toast.success("로그인 성공");
      router.replace(returnUrl);
    } catch (error: any) {
      toast.error(error?.message ?? "로그인 실패");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mx-auto max-w-sm w-full">
      <CardHeader>
        <CardTitle className="text-2xl">로그인</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">이메일</Label>
            <Input
              id="email"
              type="email"
              placeholder="email@email.com"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
          <div className="grid gap-2">
            <div className="flex items-center">
              <Label htmlFor="password">비밀번호</Label>
            </div>
            <Input
              id="password"
              type="password"
              required
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading && (
              <Spinner data-icon="inline-start" className="w-4 h-4" />
            )}
            로그인
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
