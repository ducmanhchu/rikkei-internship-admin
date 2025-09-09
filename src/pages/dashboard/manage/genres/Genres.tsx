import { useEffect, useState } from "react";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { Card } from "../../../../components/card/Card.js";
import { useLoaderData, useNavigate } from "react-router-dom";
import { QueryGroup } from "../../../../components/manage/QueryGroup.js";
import { Genre, Id, Paged } from "../../../../services/types.js";

export function Genres() {
  const navigate = useNavigate();
  const data = useLoaderData() as Paged<Id<Genre>>;
  const [loading, setLoading] = useState(false);

  useEffect(() => { setLoading(false) }, [data]);

  return <ManageLayout
    leading={
      <QueryGroup
        pageCount={data.totalPages}
        fields={[
          { column: "id", name: "Create order" },
          { column: "genreName", name: "Name" }
        ]}
        disabled={loading} />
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