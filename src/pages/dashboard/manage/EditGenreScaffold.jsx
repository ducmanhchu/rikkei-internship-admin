import "./EditGenre.css";
import { ManageLayout } from "../../../layouts/ManageLayout";

/**
 * @param {{
 *   leading: JSX.Element | JSX.Element[],
 *   actions: JSX.Element | JSX.Element[],
 *   currentInfo: import("../../../services/admin").Genre,
 *   setCurrentInfo: (value: import("../../../services/admin").Genre) => void,
 *   disabled: boolean
 * }} param0 
 */
export function EditGenreScaffold({
  leading,
  actions,
  currentInfo,
  setCurrentInfo,
  disabled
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
          value={currentInfo.name}
          onInput={e => setCurrentInfo({ ...currentInfo, name: e.currentTarget.value })} />
      </div>
      <div className="second-panel">
        <span>Image</span>
        <div className="image"></div>
      </div>
    </div>
  </ManageLayout>;
}