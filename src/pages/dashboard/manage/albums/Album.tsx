import { Location, useFetcher, useLocation, useNavigate, useSubmit } from "react-router-dom";
import { Album, AlbumType, Id } from "../../../../services/types.js";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { FormLayout, FormLayoutSection, FormSectionSplitLayout } from "../../../../layouts/FormLayout.js";
import { FancyImageInput } from "../../../../components/input/FancyImageInput.js";
import { FancyInputBox } from "../../../../components/input/FancyInputBox.js";
import { FancyInputScaffold } from "../../../../components/input/FancyInputScaffold.js";
import { FilterColumnHeader } from "../../../../components/manage/FilterColumnHeader.js";
import { useState } from "react";

export function Album() {
  const navigate = useNavigate();
  const fetcher = useFetcher();
  const submit = useSubmit();
  const { state: { id, coverImage, title, releaseDate, type } } = useLocation() as Location<Id<Album>>;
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
        <table>
          <thead>
            <tr>
              <th><FilterColumnHeader filter={null} onChangeFilter={() => { }} clickable={false}>#</FilterColumnHeader></th>
              <th><FilterColumnHeader filter={null} onChangeFilter={() => { }} clickable={false}>Title</FilterColumnHeader></th>
              <th><FilterColumnHeader filter={null} onChangeFilter={() => { }} clickable={false}>Views</FilterColumnHeader></th>
              <th><FilterColumnHeader filter={null} onChangeFilter={() => { }} clickable={false} /></th>
            </tr>
          </thead>
        </table>
      </FormLayoutSection>
    </FormLayout>
  </ManageLayout>;
}