import "./Albums.css";
import { useFetcher, useLoaderData, useNavigate } from "react-router-dom";
import { Pager } from "../../../../components/manage/Pager.js";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { Album, Id, Paged } from "../../../../services/types.js";
import { AutoFilterColumnHeader, FilterColumnHeader } from "../../../../components/manage/FilterColumnHeader.js";
import { Moment } from "../../../../components/misc/Moment.js";
import { useEffect, useState } from "react";
import { toggleElement } from "../../../../utils/arrays.js";
import { Search } from "../../../../components/manage/Search.js";

export function Albums() {
  const fetcher = useFetcher();
  const navigate = useNavigate();
  const data = useLoaderData() as Paged<Id<Album>>;
  const [selectedIds, setSelectedIds] = useState<readonly number[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(false);
    setSelectedIds([]);
  }, [data]);

  return <ManageLayout
    leading={
      selectedIds.length > 0
        ? <>
          <button type="button" className="multipart" disabled={loading} onClick={() => setSelectedIds([])}>
            <span className="icon">close</span>
            <span className="label">Clear</span>
          </button>
          <span>{selectedIds.length} albums selected</span>
        </>
        : <>
          <Search />
          <Pager />
        </>
    }
    actions={
      selectedIds.length > 0
        ? <>
          <button type="button" className="multipart scheme-red" disabled={loading} onClick={() => {
            if (!confirm(`${selectedIds.length} albums will be removed and all associated artists will be notified of inappropriate content. Continue?`)) return;
            fetcher.submit(selectedIds, { action: "takedown-bulk", method: "DELETE", encType: "application/json" });
            setLoading(true);
          }}>
            <span className="icon">hide_source</span>
            <span className="label">Take down</span>
          </button>
        </>
        : <></>
    }>
    <table className="albums sticky-header">
      <colgroup>
        <col className="select" />
        <col className="id" />
        <col className="album-image" />
        <col className="title" />
        <col className="datetime" />
        <col className="datetime" />
        <col className="datetime" />
      </colgroup>
      <thead>
        <tr>
          <th><FilterColumnHeader filter={null} onChangeFilter={() => { }} clickable={false} /></th>
          <th><AutoFilterColumnHeader column="id">#</AutoFilterColumnHeader></th>
          <th colSpan={2}><AutoFilterColumnHeader column="title">Title</AutoFilterColumnHeader></th>
          <th><AutoFilterColumnHeader column="releaseDate">Release date</AutoFilterColumnHeader></th>
          <th><AutoFilterColumnHeader column="createdAt">Created at</AutoFilterColumnHeader></th>
          <th><AutoFilterColumnHeader column="updatedAt">Last updated</AutoFilterColumnHeader></th>
        </tr>
      </thead>
      <tbody>
        {data.content.map(album => <tr key={album.id} onClick={() => navigate(`${album.id}`, { state: album })}>
          <td className="center">
            <input
              type="checkbox"
              name="Select"
              checked={selectedIds.includes(album.id)}
              onClick={e => e.stopPropagation()}
              onChange={() => setSelectedIds(toggleElement(album.id, selectedIds))} />
          </td>
          <td className="center"><span>{album.id}</span></td>
          <td><img className="album-image" src={album.coverImage} /></td>
          <td><span>{album.title}</span></td>
          <td><span><Moment utc={Date.parse(album.releaseDate)} /></span></td>
          <td><span><Moment utc={Date.parse(album.createdAt)} /></span></td>
          <td><span><Moment utc={Date.parse(album.updatedAt)} /></span></td>
        </tr>)}
      </tbody>
    </table>
  </ManageLayout>;
}