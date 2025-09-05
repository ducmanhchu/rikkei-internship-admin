import "./Banners.css";
import { useLoaderData, useNavigate } from "react-router-dom";
import { BannerQueryResult } from "../../../../services/service.js";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { Card } from "../../../../components/card/Card.js";
import { useState } from "react";
import { CardTag } from "../../../../components/card/CardTag.js";
import { CardTags } from "../../../../components/card/CardTags.js";

export function Banners() {
  const navigate = useNavigate();
  const data = useLoaderData() as BannerQueryResult;
  const [loading, setLoading] = useState(false);

  return <ManageLayout
    leading={
      <>
        <input type="search" name="Search" placeholder="Search banners..." />
        <button type="button" className="icon">search</button>
      </>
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