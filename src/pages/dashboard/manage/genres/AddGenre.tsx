import { useState } from "react";
import { EditGenreScaffold } from "./EditGenreScaffold.js";
import { useNavigate, useSubmit } from "react-router-dom";
import { GenreCreateData } from "../../../../services/admin.js";

export function AddGenre() {
  const navigate = useNavigate();
  const submit = useSubmit();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<GenreCreateData>({ genreName: "" });
  const valid = data.genreName.length > 0;

  return <EditGenreScaffold
    data={data}
    setData={setData}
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
        const form = new FormData();
        form.append("genreName", data.genreName);
        submit(form, { method: "POST", replace: true });
        setLoading(true); // once the genre is added, we open straight to edit screen
      }}>
        <span className="icon">check</span>
        <span className="label">Confirm</span>
      </button>
    </>}
    disabled={loading}
  />
}