import "./BannerEditor.css";
import { Banner, BannerCreateOrUpdateInfo } from "../../services/types.js";
import { FancyInputBox } from "../input/FancyInputBox.js";
import { useEffect, useState } from "react";

export function BannerEditor({ currentBanner, disabled = false, onBannerUpdate, onImageUpload }: {
  currentBanner: Banner,
  disabled?: boolean,
  onBannerUpdate: (info: BannerCreateOrUpdateInfo) => unknown,
  onImageUpload: (image: File) => unknown,
}) {
  const [newTitle, setNewTitle] = useState(currentBanner.title);
  const changed = currentBanner.title != newTitle;
  const valid = newTitle.length > 0;

  function revertChanges() {
    setNewTitle(currentBanner.title);
  }

  useEffect(() => { revertChanges() }, [currentBanner]);

  return <div className={`banner-editor ${changed ? "modified" : "normal"}`}>
    <img src={currentBanner.imageUrl ?? undefined} />
    <div className="gradient"></div>
    {changed ? <div className="left scheme-inverted">
      <button type="button" className="multipart" disabled={disabled || !valid} onClick={() => onBannerUpdate({
        title: newTitle
      })}>
        <span className="icon">save</span>
        <span className="label">Save changes</span>
      </button>
      <button type="button" className="multipart" disabled={disabled} onClick={() => revertChanges()}>
        <span className="icon">undo</span>
        <span className="label">Revert changes</span>
      </button>
    </div> : null}
    <div className="right scheme-inverted">
      <button type="button" className="multipart" disabled={disabled} onClick={() => {
        const uploader = document.createElement("input");
        uploader.type = "file";
        uploader.accept = "image/*";
        uploader.click();
        uploader.addEventListener("change", () => {
          if (uploader.files == null || uploader.files.length == 0) return;
          onImageUpload(uploader.files.item(0)!);
        });
      }}>
        <span className="icon">upload</span>
        <span className="label">Upload image</span>
      </button>
    </div>
    <div className="content scheme-inverted">
      <FancyInputBox
        name="Banner title"
        disabled={disabled}
        value={newTitle}
        onInput={e => setNewTitle(e.currentTarget.value)} />
    </div>
  </div>;
}