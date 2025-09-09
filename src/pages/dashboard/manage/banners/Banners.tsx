import "./Banners.css";
import { useFetcher, useLoaderData } from "react-router-dom";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { useEffect, useState } from "react";
import { QueryGroup } from "../../../../components/manage/QueryGroup.js";
import { Banner, Id, Paged } from "../../../../services/types.js";
import { BannerEditor } from "../../../../components/manage/BannerEditor.js";
import { FilterColumnHeader } from "../../../../components/manage/FilterColumnHeader.js";
import { useQuery } from "../../../../hooks/useQuery.js";
import { FancyInputBox } from "../../../../components/input/FancyInputBox.js";

export function Banners() {
  const fetcher = useFetcher();
  const data = useLoaderData() as Paged<Id<Banner>>;
  const [loading, setLoading] = useState(false);
  const [newBannerTitle, setNewBannerTitle] = useState("");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const { keyword, page, sortColumn, sortOrder, set: setQuery } = useQuery({ keywordKey: "title" });

  useEffect(() => {
    setLoading(false);
    setNewBannerTitle("");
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
      : <QueryGroup keyword={keyword} page={page} pageCount={data.totalPages} disabled={loading} setQuery={setQuery} />
    }
    actions={selectedIds.length > 0
      ? <>
        <button type="button" className="multipart scheme-red" onClick={() => {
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
      </>
      : <>
        <button type="button" className="multipart add-button" popoverTarget="add-popover">
          <span className="icon">add</span>
          <span className="label">Add</span>
        </button>
        <div id="add-popover" popover="auto">
          <div style={{ display: "flex", gap: 8, flexDirection: "column" }}>
            <FancyInputBox
              name="Banner title"
              disabled={loading}
              value={newBannerTitle}
              onInput={e => setNewBannerTitle(e.currentTarget.value)} />
            <button type="button" className="multipart no-collapse" disabled={loading || newBannerTitle.length <= 0} onClick={() => {
              const form = new FormData();
              form.set("title", newBannerTitle);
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
              filter={sortColumn == "title" ? sortOrder : null}
              onChangeFilter={(sortOrder) => setQuery({ sortColumn: "title", sortOrder })}>Banner title</FilterColumnHeader>
          </th>
        </tr>
      </thead>
      <tbody>
        {data.content.map((banner) => <tr key={banner.id}>
          <td className="center">
            <input type="checkbox" name="Select" checked={selectedIds.includes(banner.id)} onChange={() => {
              const index = selectedIds.indexOf(banner.id);
              if (index == -1) setSelectedIds([...selectedIds, banner.id]);
              else setSelectedIds([...selectedIds.slice(0, index), ...selectedIds.slice(index + 1)]);
            }} />
          </td>
          <td className="center">
            <span>{banner.id}</span>
          </td>
          <td>
            <BannerEditor
              currentBanner={banner}
              disabled={loading}
              onBannerUpdate={info => {
                const form = new FormData();
                form.set("title", info.title);
                fetcher.submit(form, { action: `${banner.id}`, method: "POST" });
                setLoading(true);
              }}
              onImageUpload={file => {
                const form = new FormData();
                form.set("file", file);
                fetcher.submit(form, { action: `${banner.id}/image`, method: "POST", encType: "multipart/form-data" });
                setLoading(true);
              }} />
          </td>
        </tr>)}
      </tbody>
    </table>
  </ManageLayout>;
}