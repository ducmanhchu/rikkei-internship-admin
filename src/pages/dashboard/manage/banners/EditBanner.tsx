import { useLoaderData, useNavigate, useSubmit } from "react-router-dom";
import { Banner, BannerInfo } from "../../../../services/service.js";
import { useEffect, useState } from "react";
import { EditBannerScaffold } from "./EditBannerScaffold.js";

export function EditBanner() {
  const navigate = useNavigate();
  const submit = useSubmit();
  const data = useLoaderData() as Banner;
  const [currentInfo, setCurrentInfo] = useState(data as BannerInfo);
  const [loading, setLoading] = useState(false);
  const changed = false
    || data.title != currentInfo.title
    || data.imageUrl != currentInfo.imageUrl
    || data.description != currentInfo.description
    || data.destination != currentInfo.destination;

  useEffect(() => { setLoading(false) }, [data]);

  return <EditBannerScaffold
    info={currentInfo}
    setInfo={setCurrentInfo}
    leading={
      <>
        <button type="button" className="multipart" onClick={() => { if (!changed || confirm("You have unsaved changes. Do you want to continue?")) navigate(-1) }}>
          <span className="icon">arrow_back</span>
          <span className="label">Back</span>
        </button>
        <span>Edit banner</span>
      </>
    }
    actions={
      <>
        <button type="button" className="multipart scheme-red" disabled={loading} onClick={() => {
          if (!confirm(`Are you sure you want to delete "${currentInfo.title}"? This action cannot be undone.`)) return;
          setLoading(true);
          submit(new FormData(), { method: "DELETE" });
        }}>
          <span className="icon">delete</span>
          <span className="label">Delete</span>
        </button>
        <button type="button" className="multipart" disabled={loading || !changed}>
          <span className="icon">undo</span>
          <span className="label">Reset</span>
        </button>
        <button type="button" className="multipart" disabled={loading || !changed} onClick={() => {
          const data = new FormData();
          data.append("title", currentInfo.title);
          data.append("description", currentInfo.description);
          data.append("imageUrl", currentInfo.imageUrl);
          data.append("destination", currentInfo.destination);
          submit(data, { method: "POST" });
          setLoading(true);
        }}>
          <span className="icon">save</span>
          <span className="label">Save</span>
        </button>
      </>
    }
    disabled={loading} />;
}