import { useNavigate, useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { EditGenreScaffold } from "./EditGenreScaffold.js";
import { GenreInfo, ServiceProvider } from "../../../../services/service.js";

export function EditGenre() {
  const navigate = useNavigate();
  const service = useContext(ServiceProvider);
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [currentInfo, setCurrentInfo] = useState<GenreInfo>({ name: "", imageUrl: "" });
  const [newInfo, setNewInfo] = useState(currentInfo);
  const changed = currentInfo.name != newInfo.name || currentInfo.imageUrl != newInfo.imageUrl;

  useEffect(() => {
    async function refresh(id: number) {
      try {
        setLoading(true);
        const genre = await service.getGenreById(id);
        setCurrentInfo(genre);
        setNewInfo(genre);
      } finally {
        setLoading(false);
      }
    }

    refresh(+id!);
  }, [id]);

  return <EditGenreScaffold
    info={newInfo}
    setInfo={setNewInfo}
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
          service.deleteGenre(+id!);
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
          try {
            setLoading(true);
            await service.updateGenre({ ...newInfo, id: +id! });
            setCurrentInfo(newInfo);
          } finally {
            setLoading(false);
          }
        }}>
          <span className="icon">save</span>
          <span className="label">Save</span>
        </button>
      </>
    }
    disabled={loading}
  />
}