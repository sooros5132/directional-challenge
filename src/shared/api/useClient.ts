
import { useMemo } from "react";
import { DirectionalClient } from "./DirectionalClient";
import { useSessionStore } from "@/src/entities/session/model/session.store";

export function useClient() {
  const accessToken = useSessionStore((state) => state.accessToken);

  return useMemo(() => new DirectionalClient({
      accessToken: accessToken ?? "",
    }), [accessToken]);
}
