import { useSubmit } from "react-router-dom";
import { EditBannerScaffold } from "./EditBannerScaffold.js";
import { useState } from "react";
import { BannerInfo } from "../../../../services/service.js";

export function AddBanner() {
  const submit = useSubmit();
  const [info, setInfo] = useState<BannerInfo>({
    title: "",
    description: "",
    destination: "",
    imageUrl: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk"
  });
  const [loading, setLoading] = useState(false);

  return <EditBannerScaffold
    info={info}
    setInfo={setInfo}
    leading={
      <>
        <button type="button" className="multipart">
          <span className="icon">arrow_back</span>
          <span className="label">Back</span>
        </button>
        <span>Add new banner</span>
      </>
    }
    actions={
      <>
        <button type="button" className="multipart" onClick={() => {
          const data = new FormData();
          data.append("title", info.title);
          data.append("description", info.description);
          data.append("imageUrl", info.imageUrl);
          data.append("destination", info.destination);
          submit(data, { method: "POST", replace: true });
          setLoading(true);
        }}>
          <span className="icon">check</span>
          <span className="label">Confirm</span>
        </button>
      </>
    }
    disabled={loading} />
}