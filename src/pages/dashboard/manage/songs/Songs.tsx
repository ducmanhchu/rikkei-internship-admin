import "./Songs.css";
import { useFetcher, useLoaderData, useNavigate } from "react-router-dom";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { Id, Paged, Song } from "../../../../services/types.js";
import { Pager } from "../../../../components/manage/Pager.js";
import { Search } from "../../../../components/manage/Search.js";
import { AutoFilterColumnHeader } from "../../../../components/manage/FilterColumnHeader.js";
import { ChipGroup } from "../../../../components/misc/ChipGroup.js";
import { Chip } from "../../../../components/misc/Chip.js";
import { playerSlice } from "../../../../redux/player.js";
import { useAppDispatch, useAppSelector } from "../../../../redux/store.js";
import { useEffect, useState } from "react";
import { toggleElement } from "../../../../utils/arrays.js";

export function Songs() {
  const fetcher = useFetcher();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const data = useLoaderData() as Paged<Id<Song>>;
  const mediaPlaying = useAppSelector(playerSlice.selectors.playing);
  const currentSong = useAppSelector(playerSlice.selectors.current);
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
    <table className="sticky-header songs">
      <colgroup>
        <col className="select" />
        <col className="id" />
        <col className="title" />
        <col className="genres" />
        <col className="views" />
        <col className="actions" />
      </colgroup>
      <thead>
        <tr>
          <th></th>
          <th><AutoFilterColumnHeader column="id">#</AutoFilterColumnHeader></th>
          <th><AutoFilterColumnHeader column="title">Title</AutoFilterColumnHeader></th>
          <th><AutoFilterColumnHeader column="genres">Genres</AutoFilterColumnHeader></th>
          <th><AutoFilterColumnHeader column="views">Views</AutoFilterColumnHeader></th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {data.content.map(song => <tr key={song.id} onClick={() => navigate(`${song.id}`, { state: song })}>
          <td className="center">
            <input
              type="checkbox"
              name="Select"
              checked={selectedIds.includes(song.id)}
              onClick={e => e.stopPropagation()}
              onChange={() => setSelectedIds(toggleElement(song.id, selectedIds))} />
          </td>
          <td className="center"><span>{song.id}</span></td>
          <td><span>{song.title}</span></td>
          <td>
            <ChipGroup>
              {song.genres.map(genre => <Chip key={genre.id}>{genre.genreName}</Chip>)}
            </ChipGroup>
          </td>
          <td className="right"><span>{song.views}</span></td>
          <td>
            <div className="button-group">
              <button type="button" className="icon" disabled={song.songUrl == null} onClick={e => {
                e.stopPropagation();

                if (currentSong?.songUrl != song.songUrl) {
                  dispatch(playerSlice.actions.setCurrent(song));
                  dispatch(playerSlice.actions.setPlaying(true));
                } else {
                  dispatch(playerSlice.actions.setPlaying(!mediaPlaying));
                }
              }}>{currentSong?.songUrl == song.songUrl && mediaPlaying ? "pause" : "play_arrow"}</button>
            </div>
          </td>
        </tr>)}
      </tbody>
    </table>
  </ManageLayout>
}