import { useState } from "react";
import { useSearchParams } from "react-router-dom";

export function Search({ queryParam = "q" }: { queryParam?: string } = {}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get(queryParam) as string ?? "");

  return <>
    <input type="search" placeholder="Search..." name="Keyword" value={keyword} onInput={e => setKeyword(e.currentTarget.value)} />
    <button type="button" className="icon" onClick={() => setSearchParams(p => {
      p.set(queryParam, keyword);
      return p;
    })}>search</button>
  </>;
}