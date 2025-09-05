import { useContext, useState } from "react";
import { EditGenreScaffold } from "./EditGenreScaffold.js";
import { useNavigate } from "react-router-dom";
import { GenreInfo, ServiceProvider } from "../../../../services/service.js";

export function AddGenre() {
  const navigate = useNavigate();
  const service = useContext(ServiceProvider);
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
        setLoading(true); // once the genre is added, we open straight to edit screen
        const result = await service.addGenre(info);
        navigate("../" + result.id, { replace: true });
      }}>
        <span className="icon">check</span>
        <span className="label">Confirm</span>
      </button>
    </>}
    disabled={loading}
  />
}