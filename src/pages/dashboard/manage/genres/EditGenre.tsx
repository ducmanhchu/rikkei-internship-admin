import { useLoaderData, useNavigate, useSubmit } from "react-router-dom";
import { useEffect, useState } from "react";
import { EditGenreScaffold } from "./EditGenreScaffold.js";
import { GenreCreateData, GenreInfo } from "../../../../services/admin.js";

export function EditGenre() {
  const navigate = useNavigate();
  const submit = useSubmit();
  const initialData = useLoaderData() as GenreInfo;
  const [currentData, setCurrentData] = useState(initialData as GenreCreateData);
  const [loading, setLoading] = useState(false);
  const changed = initialData.genreName != currentData.genreName;
  const valid = changed && currentData.genreName.length > 0;

  useEffect(() => {
    setLoading(false);
    setCurrentData(initialData);
  }, [initialData]);

  return <EditGenreScaffold
    data={currentData}
    setData={setCurrentData}
    leading={
      <>
        <button type="button" className="multipart" onClick={() => { if (!changed || confirm("You have unsaved changes. Do you want to continue?")) navigate(-1) }}>
          <span className="icon">arrow_back</span>
          <span className="label">Back</span>
        </button>
        <span>Edit genre</span>
      </>
    }
    actions={
      <>
        <button type="button" className="multipart scheme-red" disabled={loading} onClick={async () => {
          if (!confirm(`Are you sure you want to delete "${currentData.genreName}"? This action cannot be undone.`)) return;
          setLoading(true);
          submit(new FormData(), { method: "DELETE" });
        }}>
          <span className="icon">delete</span>
          <span className="label">Delete</span>
        </button>
        <button type="button" className="multipart" disabled={loading || !valid} onClick={() => setCurrentData(initialData)}>
          <span className="icon">undo</span>
          <span className="label">Reset</span>
        </button>
        <button type="button" className="multipart" disabled={loading || !valid} onClick={async () => {
          const data = new FormData();
          data.append("genreName", currentData.genreName);
          setLoading(true);
          submit(data, { method: "POST" });
        }}>
          <span className="icon">save</span>
          <span className="label">Save</span>
        </button>
      </>
    }
    disabled={loading}
  />
}