import { FancyImageInput } from "../../../../components/input/FancyImageInput.js";
import { FancyInputBox } from "../../../../components/input/FancyInputBox.js";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { BannerInfo } from "../../../../services/service.js";

export function EditBannerScaffold({ leading, actions, info, setInfo, disabled }: {
  leading: React.ReactNode,
  actions: React.ReactNode,
  info: BannerInfo,
  setInfo: (info: BannerInfo) => unknown,
  disabled: boolean
}) {
  return <ManageLayout
    leading={leading}
    actions={actions}>
    <div style={{ display: "flex", flexDirection: "column", gap: 8, padding: 8 }}>
      <FancyImageInput name="Banner image" src={info.imageUrl} onUpload={file => {
        const url = URL.createObjectURL(file); // TODO:
        setInfo({ ...info, imageUrl: url });
      }} />
      <FancyInputBox
        name="Destination"
        placeholder="https://example.com/..."
        value={info.destination}
        onInput={e => setInfo({ ...info, destination: e.currentTarget.value })} />
      <FancyInputBox
        name="Title"
        placeholder="Short title to display as headline on banner"
        value={info.title}
        onInput={e => setInfo({ ...info, title: e.currentTarget.value })} />
      <FancyInputBox
        name="Description"
        placeholder="Short description to display on banner"
        value={info.description}
        onInput={e => setInfo({ ...info, description: e.currentTarget.value })} />
    </div>
  </ManageLayout>;
}