import "../AddPopover.css";
import { useEffect, useState } from "react";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { useFetcher, useLoaderData } from "react-router-dom";
import { QueryGroup } from "../../../../components/manage/QueryGroup.js";
import { Genre, Id, Paged } from "../../../../services/types.js";
import { useQuery } from "../../../../hooks/useQuery.js";
import { FilterColumnHeader } from "../../../../components/manage/FilterColumnHeader.js";
import { GenreEditor } from "../../../../components/manage/GenreEditor.js";
import { FancyInputBox } from "../../../../components/input/FancyInputBox.js";

export function Genres() {
  const fetcher = useFetcher();
  const data = useLoaderData() as Paged<Id<Genre>>;
  const [loading, setLoading] = useState(false);
  const [newGenreName, setNewGenreName] = useState("");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const { keyword, page, sortColumn, sortOrder, set: setQuery } = useQuery();

  useEffect(() => {
    setLoading(false);
    setNewGenreName("");
    setSelectedIds([]);
  }, [data]);

  return <ManageLayout
    leading={selectedIds.length > 0
      ? <>
        <button type="button" className="multipart" onClick={() => setSelectedIds([])}>
          <span className="icon">close</span>
          <span className="label">Clear</span>
        </button>
        <span>{selectedIds.length} banners selected</span>
      </>
      : <QueryGroup pageCount={data.totalPages} keyword={keyword} page={page} setQuery={setQuery} disabled={loading} />
    }
    actions={selectedIds.length > 0
      ? <button type="button" className="multipart scheme-red" onClick={() => {
        if (selectedIds.length == 1) {
          fetcher.submit({}, { action: `${selectedIds[0]}`, method: "DELETE" });
          setLoading(true);
        } else {
          fetcher.submit(selectedIds, { action: `bulk-delete`, method: "DELETE", encType: "application/json" });
          setLoading(true);
        }
      }}>
        <span className="icon">delete</span>
        <span className="label">Delete</span>
      </button>
      : <>
        <button type="button" className="multipart add-button" popoverTarget="add-popover">
          <span className="icon">add</span>
          <span className="label">Add</span>
        </button>
        <div id="add-popover" popover="auto">
          <div style={{ display: "flex", gap: 8, flexDirection: "column" }}>
            <FancyInputBox
              name="Genre name"
              disabled={loading}
              value={newGenreName}
              onInput={e => setNewGenreName(e.currentTarget.value)} />
            <button type="button" className="multipart no-collapse" disabled={loading || newGenreName.length <= 0} onClick={() => {
              const form = new FormData();
              form.set("genreName", newGenreName);
              fetcher.submit(form, { action: "add", method: "POST" });
              setLoading(true);
            }}>
              <span className="icon">check</span>
              <span className="label">Confirm</span>
            </button>
          </div>
        </div>
      </>
    }>
    <table className="sticky-header">
      <colgroup>
        <col className="select" />
        <col className="id" />
        <col className="title" />
      </colgroup>
      <thead>
        <tr>
          <th>
            <FilterColumnHeader filter={null} onChangeFilter={() => { }} clickable={false} />
          </th>
          <th>
            <FilterColumnHeader
              filter={sortColumn == "id" ? sortOrder : null}
              onChangeFilter={(sortOrder) => setQuery({ sortColumn: "id", sortOrder })}>#</FilterColumnHeader>
          </th>
          <th>
            <FilterColumnHeader
              filter={sortColumn == "genreName" ? sortOrder : null}
              onChangeFilter={(sortOrder) => setQuery({ sortColumn: "genreName", sortOrder })}>Genre name</FilterColumnHeader>
          </th>
        </tr>
      </thead>
      <tbody>
        {data.content.map((genre) => <tr key={genre.id}>
          <td className="center"><input type="checkbox" name="Select" checked={selectedIds.includes(genre.id)} onChange={() => {
            const index = selectedIds.indexOf(genre.id);
            if (index == -1) setSelectedIds([...selectedIds, genre.id]);
            else setSelectedIds([...selectedIds.slice(0, index), ...selectedIds.slice(index + 1)]);
          }} /></td>
          <td className="center">{genre.id}</td>
          <td>
            <GenreEditor
              currentGenre={genre}
              disabled={loading}
              onGenreUpdate={info => {
                const form = new FormData();
                form.set("genreName", info.genreName);
                fetcher.submit(form, { action: `${genre.id}`, method: "POST" });
                setLoading(true);
              }} />
          </td>
        </tr>)}
      </tbody>
    </table>
  </ManageLayout>;
}