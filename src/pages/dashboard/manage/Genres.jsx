import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../redux/store";
import { genresSlice, queryGenres } from "../../../redux/genres";
import { ManageLayout } from "../../../layouts/ManageLayout";
import { Card } from "../../../components/card/Card";
import { useNavigate } from "react-router-dom";

export function Genres() {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const lastQuery = useAppSelector(genresSlice.selectors.lastQuery);
  const content = useAppSelector(genresSlice.selectors.content);
  const navigate = useNavigate();
  const [currentQuery, setCurrentQuery] = useState(lastQuery);

  async function search(dispatch) {
    try {
      setLoading(true);
      await dispatch(queryGenres(currentQuery)).unwrap();
    } finally {
      setLoading(false);
    }
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { search(dispatch) }, [dispatch, currentQuery.sort]);

  return <ManageLayout
    leading={
      <>
        <input
          type="search"
          name="Search"
          placeholder="Search..."
          disabled={loading}
          value={currentQuery.keyword ?? ""}
          onInput={e => setCurrentQuery({ ...currentQuery, keyword: e.currentTarget.value })} />
        <button type="button" className="icon" onClick={() => search(dispatch)} disabled={loading}>search</button>
        <button type="button" className={`multipart ${currentQuery.sort ? "scheme-inverted" : "scheme-normal"}`} popoverTarget="sort-popover">
          <span className="icon">sort</span>
          <span className="label">Sort</span>
        </button>
        <div id="sort-popover" popover="auto" style={{ left: "anchor(left)", top: "anchor(bottom)" }} disabled={loading}>
          <button type="button" className={`multipart no-collapse ${currentQuery.sort ? "scheme-inverted" : "scheme-normal"}`} onClick={() => setCurrentQuery({ ...currentQuery, sort: !currentQuery.sort })}>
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
      {content.map((genre) => (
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