import { useState } from "react";
import { EditGenreScaffold } from "./EditGenreScaffold.js";
import { useNavigate, useSubmit } from "react-router-dom";
import { GenreInfo } from "../../../../services/service.js";

export function AddGenre() {
  const navigate = useNavigate();
  const submit = useSubmit();
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState<GenreInfo>({ name: "", imageUrl: "" });
  const valid = info.name.length > 0;

  return <EditGenreScaffold
    info={info}
    setInfo={setInfo}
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
        const data = new FormData();
        data.append("name", info.name);
        data.append("imageUrl", info.imageUrl);
        submit(data, { method: "POST", replace: true });
        setLoading(true); // once the genre is added, we open straight to edit screen
      }}>
        <span className="icon">check</span>
        <span className="label">Confirm</span>
      </button>
    </>}
    disabled={loading}
  />
}