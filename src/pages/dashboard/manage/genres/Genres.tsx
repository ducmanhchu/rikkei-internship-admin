import { useEffect, useState } from "react";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { Card } from "../../../../components/card/Card.js";
import { useLoaderData, useNavigate, useSearchParams } from "react-router-dom";
import { GenreQueryResult, SortBy } from "../../../../services/service.js";
import { QueryGroup } from "../../../../components/manage/QueryGroup.js";

export function Genres() {
  const navigate = useNavigate();
  const data = useLoaderData() as GenreQueryResult;
  const [searchParam, setSearchParam] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const keyword = searchParam.get("q") ?? "";
  const sort = searchParam.get("sort") as SortBy ?? SortBy.None;

  useEffect(() => { setLoading(false) }, [data]);

  return <ManageLayout
    leading={
      <QueryGroup keyword={keyword} sort={sort} disabled={loading} onQueryChange={(newKeyword, newSort) => {
        setLoading(true);
        setSearchParam({ q: newKeyword, sort: newSort });
      }} />
    }
    actions={
      <>
        <button type="button" className="multipart" onClick={() => navigate("add")}>
          <span className="icon">add</span>
          <span className="label">Add</span>
        </button>
      </>
    }>
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
      gridAutoRows: "200px",
      gap: "8px",
      padding: "8px"
    }}>
      {data.content.map((genre) => (
        <Card
          key={genre.id}
          image={<></>}
          onClick={() => navigate(`${genre.id}`)}
          disabled={loading}>
          <h1>{genre.name}</h1>
        </Card>
      ))}
    </div>
  </ManageLayout>;
}