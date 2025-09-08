import { useLoaderData, useNavigate, useSubmit } from "react-router-dom";
import { useEffect, useState } from "react";
import { EditGenreScaffold } from "./EditGenreScaffold.js";
import { Genre, GenreInfo } from "../../../../services/service.js";

export function EditGenre() {
  const navigate = useNavigate();
  const submit = useSubmit();
  const data = useLoaderData() as Genre;
  const [currentInfo, setCurrentInfo] = useState(data as GenreInfo);
  const [loading, setLoading] = useState(false);
  const changed = data.name != currentInfo.name || data.imageUrl != currentInfo.imageUrl;

  useEffect(() => {
    setLoading(false);
    setCurrentInfo(data);
  }, [data]);

  return <EditGenreScaffold
    info={currentInfo}
    setInfo={setCurrentInfo}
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
          if (!confirm(`Are you sure you want to delete "${currentInfo.name}"? This action cannot be undone.`)) return;
          setLoading(true);
          submit(new FormData(), { method: "DELETE" });
          navigate(-1);
        }}>
          <span className="icon">delete</span>
          <span className="label">Delete</span>
        </button>
        <button type="button" className="multipart" disabled={loading || !changed} onClick={() => setCurrentInfo(currentInfo)}>
          <span className="icon">undo</span>
          <span className="label">Reset</span>
        </button>
        <button type="button" className="multipart" disabled={loading || !changed} onClick={async () => {
          const data = new FormData();
          data.append("name", currentInfo.name);
          data.append("imageUrl", currentInfo.imageUrl); // TODO: this should be blob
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