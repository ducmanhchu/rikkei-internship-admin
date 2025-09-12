import { useLoaderData, useSearchParams } from "react-router-dom";
import { Paged } from "../services/types.js";

export interface UsePager {
  readonly page: number;
  readonly totalPages: number;
  setPage(page: number): void;
}

export function usePager(): UsePager {
  const [params, setParams] = useSearchParams();
  const { totalPages } = useLoaderData() as Paged<unknown>;
  const page = Number(params.get("page"));

  return {
    page,
    totalPages,
    setPage: (page) =>
      setParams((p) => {
        p.set("page", `${page}`);
        return p;
      }),
  };
}
