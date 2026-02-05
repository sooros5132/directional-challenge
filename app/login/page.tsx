import { LoginForm } from "@/src/features/auth/login/ui/LoginForm";
import { Suspense } from "react";
import { Spinner } from "@/src/shared/ui/spinner";

export default function LoginPage() {
  return (
    <div className="flex w-full py-20 items-center justify-center px-4">
      <Suspense fallback={<Spinner className="size-8" />}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
