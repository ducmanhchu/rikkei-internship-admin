import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { mockService } from "../../../services/admin";
import { useAppSelector } from "../../../redux/store";
import { genresSlice } from "../../../redux/genres";
import { EditGenreScaffold } from "./EditGenreScaffold";

export function EditGenre() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const cachedInfo = useAppSelector(s => genresSlice.selectors.genreById(s, +id)) ?? { id: +id, name: "" };

  /** @type {[import("../../../services/admin").Genre, (value: import("../../../services/admin").Genre) => void]} */
  const [initialInfo, setInitialInfo] = useState(cachedInfo);

  /** @type {[import("../../../services/admin").Genre, (value: import("../../../services/admin").Genre) => void]} */
  const [currentInfo, setCurrentInfo] = useState(initialInfo);

  const isSameAsInitial = currentInfo.name == initialInfo.name;
  const validForSaving = !isSameAsInitial && currentInfo.name.length > 0;

  async function refresh(id) {
    try {
      setLoading(true);
      const result = await mockService.getById(id);
      setCurrentInfo(result);
      setInitialInfo(result);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { refresh(+id) }, [id]);

  return <EditGenreScaffold
    currentInfo={currentInfo}
    setCurrentInfo={setCurrentInfo}
    leading={
      <>
        <button type="button" className="multipart" onClick={() => {
          if (isSameAsInitial || confirm("You have unsaved changes. Do you want to continue?")) navigate(-1)
        }}>
          <span className="icon">arrow_back</span>
          <span className="label">Back</span>
        </button>
        <span>Edit genre</span>
      </>
    }
    actions={
      <>
        <button type="button" className="multipart scheme-red" disabled={loading} onClick={async () => {
          if (!confirm(`Are you sure you want to delete "${initialInfo.name}"? This action cannot be undone.`)) return;
          setLoading(true);
          await mockService.delete(initialInfo.id);
          navigate(-1);
        }}>
          <span className="icon">delete</span>
          <span className="label">Delete</span>
        </button>
        <button type="button" className="multipart" disabled={loading || isSameAsInitial} onClick={() => setCurrentInfo(initialInfo)}>
          <span className="icon">undo</span>
          <span className="label">Reset</span>
        </button>
        <button type="button" className="multipart" disabled={loading || !validForSaving} onClick={async () => {
          try {
            setLoading(true);
            await mockService.update(currentInfo);
            setInitialInfo(currentInfo);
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