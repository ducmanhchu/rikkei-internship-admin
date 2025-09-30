import { useSearchParams } from "react-router-dom";
import { SortOrder } from "../services/types.js";

export function useQuery({ keywordKey = "keyword" }: {
  keywordKey?: string;
} = {}): UseQuery {
  const [searchParam, setSearchParam] = useSearchParams();
  const keyword = searchParam.get(keywordKey) ?? "";
  const sort = searchParam.get("sort")?.split(",", 2);
  const sortColumn = sort?.[0] ?? "id";
  const sortOrder = sort?.[1] as SortOrder ?? SortOrder.Ascending;
  const page = +(searchParam.get("page") ?? "0");

  return {
    keyword,
    sortColumn,
    sortOrder,
    page,
    set: ({
      keyword: newKeyword = keyword,
      page: newPage = page,
      sortColumn: newSortColumn = sortColumn,
      sortOrder: newSortOrder = sortOrder,
    }) => {
      setSearchParam({
        [keywordKey]: newKeyword,
        sort: `${newSortColumn},${newSortOrder}`,
        page: `${newPage}`,
      });
    },
  };
}

interface QueryInfo {
  keyword: string;
  sortColumn: string;
  sortOrder: SortOrder;
  page: number;
}

export type UseQuery = Readonly<QueryInfo> & {
  set(info: Partial<QueryInfo>): void;
};
