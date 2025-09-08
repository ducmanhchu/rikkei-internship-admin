import "./EditGenre.css";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { Genre, GenreInfo } from "../../../../services/service.js";

export function EditGenreScaffold({ leading, actions, info, setInfo, disabled }: {
  leading: React.ReactNode,
  actions: React.ReactNode,
  info: GenreInfo,
  setInfo: (value: GenreInfo) => void,
  disabled: boolean
}) {
  return <ManageLayout
    leading={leading}
    actions={actions}
  >
    <div className="edit-genre">
      <div className="first-panel">
        <span>Genre name</span>
        <input
          type="text"
          name="Genre name"
          placeholder="Enter genre name..."
          disabled={disabled}
          value={info.name}
          onInput={e => setInfo({ ...info, name: e.currentTarget.value })} />
      </div>
      <div className="second-panel">
        <span>Image</span>
        <div className="image"></div>
      </div>
    </div>
  </ManageLayout>;
}