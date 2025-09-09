import { useEffect, useState } from "react";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { Card } from "../../../../components/card/Card.js";
import { useLoaderData, useNavigate, useSearchParams } from "react-router-dom";
import { QueryGroup } from "../../../../components/manage/QueryGroup.js";
import { GenreQueryData } from "../../../../services/admin.js";
import { SortOrder } from "../../../../services/types.js";

export function Genres() {
  const navigate = useNavigate();
  const data = useLoaderData() as GenreQueryData;
  const [searchParam, setSearchParam] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const keyword = searchParam.get("keyword") ?? "";
  const sort = searchParam.get("sort")?.split(",", 2);
  const page = +(searchParam.get("page") ?? "0");

  useEffect(() => { setLoading(false) }, [data]);

  return <ManageLayout
    leading={
      <QueryGroup
        keyword={keyword}
        sort={[sort?.[0] ?? "id", sort?.[1] as SortOrder ?? SortOrder.Ascending]}
        page={page}
        pageCount={data.totalPages}
        fields={[
          { column: "id", name: "Create order" },
          { column: "genreName", name: "Name" }
        ]}
        disabled={loading}
        onQueryChange={(keyword, sort, page) => {
          setLoading(true);
          setSearchParam({ keyword, sort: sort.join(","), page: page.toString() });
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
          <h1>{genre.genreName}</h1>
        </Card>
      ))}
    </div>
  </ManageLayout>;
}