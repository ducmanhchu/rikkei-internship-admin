import { useContext, useEffect, useState } from "react";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { Card } from "../../../../components/card/Card.js";
import { useNavigate } from "react-router-dom";
import { GenreQueryOptions, GenreQueryResult, ServiceProvider, SortBy } from "../../../../services/service.js";

export function Genres() {
  const navigate = useNavigate();
  const service = useContext(ServiceProvider);
  const [query, setQuery] = useState<GenreQueryOptions>({ keyword: "", page: 0, entriesPerPage: 20, sort: SortBy.None });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenreQueryResult>();

  async function search() {
    try {
      setLoading(true);
      const result = await service.queryGenres(query);
      setResult(result);
    } finally {
      setLoading(false);
    }
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { search() }, [query.sort]);

  return <ManageLayout
    leading={
      <>
        <input
          type="search"
          name="Search"
          placeholder="Search..."
          disabled={loading}
          value={query.keyword}
          onInput={e => setQuery({ ...query, keyword: e.currentTarget.value })} />
        <button type="button" className="icon" onClick={() => search()} disabled={loading}>search</button>
        <button type="button" className={`multipart ${query.sort != SortBy.None ? "scheme-inverted" : "scheme-normal"}`} popoverTarget="sort-popover">
          <span className="icon">sort</span>
          <span className="label">Sort</span>
        </button>
        <div id="sort-popover" popover="auto" style={{ left: "anchor(left)", top: "anchor(bottom)" }}>
          <button
            type="button"
            className={`multipart no-collapse ${query.sort == SortBy.Name ? "scheme-inverted" : "scheme-normal"}`}
            onClick={() => setQuery({ ...query, sort: query.sort == SortBy.Name ? SortBy.None : SortBy.Name })}>
            <span className="icon">sort</span>
            <span className="label">Sort by name</span>
          </button>
        </div>
      </>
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
      {result?.content.map((genre) => (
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