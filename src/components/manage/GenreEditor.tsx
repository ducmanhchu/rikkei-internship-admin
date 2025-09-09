import "./GenreEditor.css";
import { Genre } from "../../services/types.js";
import { useEffect, useState } from "react";

export function GenreEditor({ currentGenre, disabled = false, onGenreUpdate }: {
  currentGenre: Genre,
  disabled?: boolean,
  onGenreUpdate: (info: Genre) => unknown
}) {
  const [newName, setNewName] = useState(currentGenre.genreName);
  const changed = currentGenre.genreName != newName;
  const valid = newName.length > 0;

  function revertChanges() {
    setNewName(currentGenre.genreName);
  }

  useEffect(() => { revertChanges() }, [currentGenre]);

  return <div className="genre-editor">
    <input type="text" name="Genre name" placeholder="Genre name..." value={newName} onInput={e => setNewName(e.currentTarget.value)} />
    {changed
      ? <>
        <button type="button" className="multipart" disabled={disabled} onClick={() => revertChanges()}>
          <span className="icon">undo</span>
          <span className="label">Revert</span>
        </button>
        <button type="button" className="multipart" disabled={disabled || !valid} onClick={() => onGenreUpdate({
          genreName: newName
        })}>
          <span className="icon">save</span>
          <span className="label">Save</span>
        </button>
      </>
      : null}
  </div>;
}