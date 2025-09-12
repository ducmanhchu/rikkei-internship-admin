import { Location, useLocation, useNavigate, useSubmit } from "react-router-dom";
import { Id, Song } from "../../../../services/types.js";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { FormLayout, FormLayoutSection, ListLayout } from "../../../../layouts/FormLayout.js";
import { useAppDispatch, useAppSelector } from "../../../../redux/store.js";
import { playerSlice } from "../../../../redux/player.js";
import { FancyInputBox } from "../../../../components/input/FancyInputBox.js";
import { FancyInputScaffold } from "../../../../components/input/FancyInputScaffold.js";
import { ChipGroup } from "../../../../components/misc/ChipGroup.js";
import { Chip } from "../../../../components/misc/Chip.js";
import { useState } from "react";

export function Song() {
  const navigate = useNavigate();
  const submit = useSubmit();
  const { state: data } = useLocation() as Location<Id<Song>>;
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const mediaPlaying = useAppSelector(playerSlice.selectors.playing);
  const currentSong = useAppSelector(playerSlice.selectors.current);
  const songPlaying = currentSong?.fileUrl == data.fileUrl && mediaPlaying;

  return <ManageLayout
    leading={
      <>
        <button type="button" className="multipart" onClick={() => navigate(-1)}>
          <span className="icon">arrow_back</span>
          <span className="label">Back</span>
        </button>
        <span>Edit song</span>
      </>
    }
    actions={
      <>
        <button type="button" className="icon" onClick={() => {
          if (currentSong?.fileUrl != data.fileUrl) {
            dispatch(playerSlice.actions.setCurrent(data));
            dispatch(playerSlice.actions.setPlaying(true));
          } else {
            dispatch(playerSlice.actions.setPlaying(!mediaPlaying));
          }
        }}>{songPlaying ? "pause" : "play_arrow"}</button>
        <button type="button" className="multipart scheme-red" onClick={() => {
          if (!confirm(`Take down "${data.title}" for inappropriate content? Artist will also be notified of takedown action.`)) return;
          submit({}, { action: "takedown", method: "DELETE", replace: true });
          setLoading(true);
        }}>
          <span className="icon">hide_source</span>
          <span className="label">Take down song</span>
        </button>
      </>
    }>
    <FormLayout>
      <FormLayoutSection title="Song metadata">
        <ListLayout>
          <FancyInputBox type="text" name="Title" value={data.title} disabled />
          <FancyInputScaffold name="Genres">
            <ChipGroup>
              {data.genres.map(genre => <Chip key={genre.id}>{genre.genreName}</Chip>)}
            </ChipGroup>
          </FancyInputScaffold>
        </ListLayout>
      </FormLayoutSection>
    </FormLayout>
  </ManageLayout>
}