import { useState } from "react";
import { EditGenreScaffold } from "./EditGenreScaffold";
import { useNavigate } from "react-router-dom";
import { mockService } from "../../../services/admin";

export function AddGenre() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  /** @type {[import("../../../services/admin").Genre, (value: import("../../../services/admin").Genre) => void]} */
  const [currentInfo, setCurrentInfo] = useState({ id: 0, name: "" });

  const valid = currentInfo.name.length > 0;

  return <EditGenreScaffold
    currentInfo={currentInfo}
    setCurrentInfo={setCurrentInfo}
    leading={
      <>
        <button type="button" className="multipart" onClick={() => navigate(-1)}>
          <span className="icon">arrow_back</span>
          <span className="label">Back</span>
        </button>
        <span>Add new genre</span>
      </>
    }
    actions={<>
      <button type="button" className="multipart" disabled={loading || !valid} onClick={async () => {
        setLoading(true); // once the genre is added, we open straight to edit screen
        const result = await mockService.add(currentInfo);
        navigate("../" + result.id, { replace: true });
      }}>
        <span className="icon">check</span>
        <span className="label">Confirm</span>
      </button>
    </>}
    disabled={loading}
  />
}