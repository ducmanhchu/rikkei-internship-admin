import "./EditGenre.css";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { FancyInputBox } from "../../../../components/input/FancyInputBox.js";
import { GenreCreateData } from "../../../../services/admin.js";
import { FancyImageInput } from "../../../../components/input/FancyImageInput.js";

export function EditGenreScaffold({ leading, actions, data, setData, disabled }: {
  leading: React.ReactNode,
  actions: React.ReactNode,
  data: GenreCreateData,
  setData: (value: GenreCreateData) => void,
  disabled: boolean
}) {
  return <ManageLayout
    leading={leading}
    actions={actions}
  >
    <div className="edit-genre">
      <div className="first-panel">
        <FancyInputBox
          type="text"
          name="Genre name"
          placeholder="Electronic, Pop, Rock, etc..."
          support="The display name of the genre"
          disabled={disabled}
          value={data.genreName}
          onInput={e => setData({ ...data, genreName: e.currentTarget.value })} />
      </div>
      <div className="second-panel">
        <FancyImageInput name="Display image" />
      </div>
    </div>
  </ManageLayout>;
}