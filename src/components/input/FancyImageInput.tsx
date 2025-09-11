import "./FancyImageInput.css";
import { FancyInputScaffold } from "./FancyInputScaffold.js";

export function FancyImageInput({ className = "", src, name, support, disabled = false, onUpload }: {
  className?: string,
  src?: string,
  name?: string,
  support?: string,
  disabled?: boolean,
  onUpload?: (file: File) => unknown
}) {
  return <FancyInputScaffold name={name} support={support} className={`image ${className}`}>
    <div className="image">
      <img src={src ?? "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk"} />
      {
        onUpload != null
          ? <button type="button" className="multipart no-collapse upload-button" disabled={disabled} onClick={() => {
            const temp = document.createElement("input");
            temp.type = "file";
            temp.click();
            temp.onchange = () => {
              if (temp.files == null || temp.files.length != 1) return;
              onUpload(temp.files.item(0)!!);
            };
          }}>
            <span className="icon">upload</span>
            <span className="label">Upload image</span>
          </button>
          : null
      }
    </div>
  </FancyInputScaffold>;
}