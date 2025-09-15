import "./Album.css";
import { Location, useLocation, useNavigate, useSubmit } from "react-router-dom";
import { Album, AlbumType, Id } from "../../../../services/types.js";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { FormLayout, FormLayoutSection, FormSectionSplitLayout } from "../../../../layouts/FormLayout.js";
import { FancyImageInput } from "../../../../components/input/FancyImageInput.js";
import { FancyInputBox } from "../../../../components/input/FancyInputBox.js";
import { FancyInputScaffold } from "../../../../components/input/FancyInputScaffold.js";
import { FilterColumnHeader } from "../../../../components/manage/FilterColumnHeader.js";
import { useState } from "react";
import { ChipGroup } from "../../../../components/misc/ChipGroup.js";
import { Chip } from "../../../../components/misc/Chip.js";
import { useAppDispatch, useAppSelector } from "../../../../redux/store.js";
import { playerSlice } from "../../../../redux/player.js";

export function Album() {
  const navigate = useNavigate();
  const submit = useSubmit();
  const dispatch = useAppDispatch();
  const mediaPlaying = useAppSelector(playerSlice.selectors.playing);
  const currentSong = useAppSelector(playerSlice.selectors.current);
  const { state: { id, coverImage, title, releaseDate, type, songs } } = useLocation() as Location<Id<Album>>;
  const [loading, setLoading] = useState(false);

  return <ManageLayout
    leading={
      <>
        <button type="button" className="multipart" onClick={() => navigate(-1)}>
          <span className="icon">arrow_back</span>
          <span className="label">Back</span>
        </button>
        <span>Edit album</span>
      </>
    }
    actions={
      <>
        <button type="button" className="multipart scheme-red" onClick={() => {
          if (!confirm(`Take down "${title}" for inappropriate content? Artist will also be notified of takedown action.`)) return;
          submit({}, { action: "takedown", method: "DELETE", replace: true });
          setLoading(true);
        }}>
          <span className="icon">hide_source</span>
          <span className="label">Take down album</span>
        </button>
      </>
    }
  >
    <FormLayout>
      <FormLayoutSection title="Album metadata">
        <FormSectionSplitLayout
          minor={
            <>
              <FancyImageInput
                src={coverImage}
                name="Album cover"
                support="All songs listed in this album will also be displayed with this cover" />
            </>
          }
          major={
            <>
              <FancyInputBox type="text" name="Title" value={title} disabled />
              <div className="flex-row">
                <FancyInputBox type="datetime-local" name="Release date" value={releaseDate} disabled />
                <FancyInputScaffold name="Album type">
                  <select value={type} disabled>
                    <option value={AlbumType.Free}>Free</option>
                    <option value={AlbumType.Premium}>Premium</option>
                  </select>
                </FancyInputScaffold>
              </div>
            </>
          } />
      </FormLayoutSection>
      <FormLayoutSection title="Songs">
        <table className="album-songs">
          <colgroup>
            <col className="id" />
            <col className="title" />
            <col className="genres" />
            <col className="views" />
            <col className="actions" />
          </colgroup>
          <thead>
            <tr>
              <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>#</FilterColumnHeader></th>
              <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Title</FilterColumnHeader></th>
              <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Genres</FilterColumnHeader></th>
              <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Views</FilterColumnHeader></th>
              <th><FilterColumnHeader filter={null} onChangeFilter={() => { }} clickable={false} /></th>
            </tr>
          </thead>
          <tbody>
            {(songs ?? []).sort((a, b) => a.id - b.id).map((song, index) => <tr key={song.id} className={currentSong?.songUrl == song.songUrl && mediaPlaying ? "playing" : "not-playing"}>
              <td className="center"><span>{index + 1}</span></td>
              <td><span>{song.title}</span></td>
              <td>
                <ChipGroup>
                  {song.genres.map(genre => <Chip>{genre.genreName}</Chip>)}
                </ChipGroup>
              </td>
              <td className="right"><span>{song.views}</span></td>
              <td>
                <div className="button-group">
                  <button type="button" className="icon" disabled={loading || song.songUrl == null} onClick={() => {
                    if (currentSong?.songUrl != song.songUrl) {
                      dispatch(playerSlice.actions.setCurrent(song));
                      dispatch(playerSlice.actions.setPlaying(true));
                    } else {
                      dispatch(playerSlice.actions.setPlaying(!mediaPlaying));
                    }
                  }}>{currentSong?.songUrl == song.songUrl && mediaPlaying ? "pause" : "play_arrow"}</button>
                  <button type="button" className="multipart" disabled={loading} onClick={() => navigate(`/manage/songs/${song.id}`, { state: song })}>
                    <span className="icon">info</span>
                    <span className="label">Info</span>
                  </button>
                </div>
              </td>
            </tr>)}
          </tbody>
        </table>
      </FormLayoutSection>
    </FormLayout>
  </ManageLayout>;
}