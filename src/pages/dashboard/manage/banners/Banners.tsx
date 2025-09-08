import "./Banners.css";
import { useLoaderData, useNavigate, useSearchParams } from "react-router-dom";
import { BannerQueryResult, SortBy } from "../../../../services/service.js";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { Card } from "../../../../components/card/Card.js";
import { useEffect, useState } from "react";
import { CardTag } from "../../../../components/card/CardTag.js";
import { CardTags } from "../../../../components/card/CardTags.js";
import { QueryGroup } from "../../../../components/manage/QueryGroup.js";

export function Banners() {
  const navigate = useNavigate();
  const data = useLoaderData() as BannerQueryResult;
  const [searchParam, setSearchParam] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [keyword, setKeyword] = useState(searchParam.get("q") ?? "");
  const sort = searchParam.get("sort") as SortBy ?? SortBy.None;

  useEffect(() => {
    setLoading(false);
    setKeyword(searchParam.get("q") ?? "");
  }, [searchParam, data]);

  return <ManageLayout
    leading={
      <QueryGroup keyword={keyword} sort={sort} disabled={loading} onQueryChange={(newKeyword, newSort) => {
        setLoading(true);
        setSearchParam({ q: newKeyword, sort: newSort });
      }} />
    }
    actions={
      <>
        <button type="button" className="multipart">
          <span className="icon">add</span>
          <span className="label">Add</span>
        </button>
      </>
    }>
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
      gridAutoRows: "300px",
      gap: "8px",
      padding: "8px"
    }}>
      {data.content.map((banner) => <Card
        key={banner.id}
        image={<CardTags><CardTag>{
          // TODO: refactor this to function
          banner.destination.match(/^\/@admin\/playlists\/[0-9A-Fa-f]+$/) ? "Playlist"
            : banner.destination.match(/^\/@admin\/songs\/.+$/) ? "Song"
              : "External"
        }</CardTag></CardTags>}
        imageUrl={banner.imageUrl}
        onClick={() => navigate(`${banner.id}`)}
        disabled={loading}>
        <h1>{banner.title}</h1>
        <p>{banner.description}</p>
      </Card>)}
    </div>
  </ManageLayout>;
}