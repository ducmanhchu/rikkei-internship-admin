import "./User.css";
import { Location, useFetcher, useLocation, useNavigate } from "react-router-dom";
import { User, UserStatus } from "../../../../services/types.js";
import { FancyImageInput } from "../../../../components/input/FancyImageInput.js";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { FancyInputBox } from "../../../../components/input/FancyInputBox.js";
import { FancyInputScaffold } from "../../../../components/input/FancyInputScaffold.js";
import { ChipGroup } from "../../../../components/misc/ChipGroup.js";
import { Chip } from "../../../../components/misc/Chip.js";
import { useEffect, useState } from "react";
import { FormLayout, FormLayoutSection, FormSectionSplitLayout } from "../../../../layouts/FormLayout.js";
import { FilterColumnHeader } from "../../../../components/manage/FilterColumnHeader.js";
import { Moment } from "../../../../components/misc/Moment.js";

export function User() {
  const navigate = useNavigate();
  const fetcher = useFetcher();
  const location = useLocation() as Location<User>;
  const [loading, setLoading] = useState(false);
  const changed = false;
  const valid = true;

  function revertChanges() {
    // TODO:
  }

  useEffect(() => {
    setLoading(false);
    revertChanges();
  }, [location.state]);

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
    <FormLayout>
      <FormLayoutSection title="User info">
        <FormSectionSplitLayout
          minor={
            <>
              <FancyImageInput
                className="profileImage"
                name="Profile image"
                src={location.state.profileImage ?? undefined}
                disabled={loading}
                onUpload={file => {
                  const form = new FormData();
                  form.set("file", file);
                  fetcher.submit(form, { action: "profileImage", method: "POST", encType: "multipart/form-data" });
                  setLoading(true);
                }}
                support="Only .png, .jpg, .bmp and .gif formats are supported" />
            </>
          }
          major={
            <>
              <FancyInputBox
                name="Email"
                support="User's email address cannot be changed"
                disabled
                value={location.state.email} />
              <div className="flex-row">
                <FancyInputBox name="First name" value={location.state.firstName} disabled />
                <FancyInputBox name="Last name" value={location.state.lastName} disabled />
              </div>
              <FancyInputBox name="Bio" value={location.state.bio ?? ""} disabled />
              <div className="flex-row">
                <FancyInputScaffold name="Account status">
                  <select name="Account status" value={location.state.status} onChange={e => {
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
                    {location.state.roles.map(role => <Chip key={role.id}><span>{role.roleName}</span></Chip>)}
                    {/* <Chip onClick={() => { }}><span className="icon">add</span></Chip> */}
                  </ChipGroup>
                </FancyInputScaffold>
              </div>
            </>
          } />
      </FormLayoutSection>
      {location.state.roles.find(role => role.roleName == "ROLE_ARTIST")
        ? <>
          <FormLayoutSection title="Artist's albums">
            <table className="artist-albums">
              <colgroup>
                <col className="id" />
                <col className="cover-image" />
                <col className="title" />
                <col className="datetime" />
                <col className="datetime" />
                <col className="datetime" />
              </colgroup>
              <thead>
                <tr>
                  <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>#</FilterColumnHeader></th>
                  <th colSpan={2}><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Title</FilterColumnHeader></th>
                  <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Release date</FilterColumnHeader></th>
                  <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Created at</FilterColumnHeader></th>
                  <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Last updated</FilterColumnHeader></th>
                </tr>
              </thead>
              <tbody>
                {location.state.albums.map(album => <tr key={album.id} onClick={() => navigate(`/manage/albums/${album.id}`, { state: album })}>
                  <td className="center"><span>{album.id}</span></td>
                  <td><img className="cover-image" src={album.coverImage} /></td>
                  <td><span>{album.title}</span></td>
                  <td><span><Moment utc={Date.parse(album.releaseDate)} /></span></td>
                  <td><span><Moment utc={Date.parse(album.createdAt)} /></span></td>
                  <td><span><Moment utc={Date.parse(album.updatedAt)} /></span></td>
                </tr>)}
              </tbody>
            </table>
          </FormLayoutSection>
        </>
        : null}
    </FormLayout>
  </ManageLayout>;
}