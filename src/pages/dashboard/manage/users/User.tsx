import "./User.css";
import { useFetcher, useLoaderData, useNavigate } from "react-router-dom";
import { Id, User, UserStatus } from "../../../../services/types.js";
import { FancyImageInput } from "../../../../components/input/FancyImageInput.js";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { FancyInputBox } from "../../../../components/input/FancyInputBox.js";
import { FancyInputScaffold } from "../../../../components/input/FancyInputScaffold.js";
import { ChipGroup } from "../../../../components/misc/ChipGroup.js";
import { Chip } from "../../../../components/misc/Chip.js";
import { useEffect, useState } from "react";

export function User() {
  const navigate = useNavigate();
  const fetcher = useFetcher();
  const data = useLoaderData() as Id<User>;
  const [loading, setLoading] = useState(false);
  const changed = false;
  const valid = true;

  function revertChanges() {
    // TODO:
  }

  useEffect(() => {
    setLoading(false);
    revertChanges();
  }, [data]);

  return <ManageLayout
    leading={
      <>
        <button type="button" className="multipart" onClick={() => navigate(-1)}>
          <span className="icon">arrow_back</span>
          <span className="label">Back</span>
        </button>
        <span>Edit user</span>
      </>
    }
    actions={
      <>
        <button type="button" className="multipart" disabled={loading || !changed} onClick={revertChanges}>
          <span className="icon">undo</span>
          <span className="label">Revert changes</span>
        </button>
        <button type="button" className="multipart" disabled={loading || !changed || !valid}>
          <span className="icon">save</span>
          <span className="label">Save changes</span>
        </button>
      </>
    }>
    <div className="user-page">
      <div className="section">
        <header><span>User info</span></header>
        <div className="content divided">
          <div className="first">
            <FancyImageInput
              className="profileImage"
              name="Profile image"
              src={data.profileImage ?? undefined}
              disabled={loading}
              onUpload={file => {
                const form = new FormData();
                form.set("file", file);
                fetcher.submit(form, { action: "profileImage", method: "POST", encType: "multipart/form-data" });
                setLoading(true);
              }}
              support="Only .png, .jpg, .bmp and .gif formats are supported" />
          </div>
          <div className="second">
            <FancyInputBox
              name="Email"
              support="User's email address cannot be changed"
              disabled
              value={data.email} />
            <div className="input-group row">
              <FancyInputBox name="First name" value={data.firstName} disabled />
              <FancyInputBox name="Last name" value={data.lastName} disabled />
            </div>
            <FancyInputBox name="Bio" value={data.bio ?? ""} disabled />
            <div className="input-group">
              <FancyInputScaffold name="Account status">
                <select name="Account status" value={data.status} onChange={e => {
                  const status = e.currentTarget.value as UserStatus;
                  const form = new FormData();
                  form.set("status", status);
                  fetcher.submit(form, { action: "status", method: "POST" });
                }}>
                  <option value={UserStatus.Active}>Active</option>
                  <option value={UserStatus.Verify}>Verify</option>
                  <option value={UserStatus.Blocked}>Blocked</option>
                </select>
              </FancyInputScaffold>
              <FancyInputScaffold name="Roles">
                <ChipGroup>
                  {data.roles.map(role => <Chip key={role.id}><span>{role.roleName}</span></Chip>)}
                  {/* <Chip onClick={() => { }}><span className="icon">add</span></Chip> */}
                </ChipGroup>
              </FancyInputScaffold>
            </div>
          </div>
        </div>
      </div>
    </div>
  </ManageLayout>;
}