import "./User.css";
import { Location, useFetcher, useLocation, useNavigate, useRouteLoaderData } from "react-router-dom";
import { Id, User, UserStatus } from "../../../../services/types.js";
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
import { useTranslation } from "react-i18next";

export function User() {
  const [t] = useTranslation();
  const navigate = useNavigate();
  const fetcher = useFetcher();
  const location = useLocation() as Location<Id<User>>;
  const currentUser = useRouteLoaderData("dashboard") as Id<User>;
  const [user, setUser] = useState(location.state);
  const [loading, setLoading] = useState(false);
  const modifiable = currentUser.id == location.state.id && currentUser.roles.find(role => ["ROLE_USER", "ROLE_ARTIST"].includes(role.roleName)) != null;

  const [firstName, setFirstName] = useState(location.state.firstName);
  const [lastName, setLastName] = useState(location.state.lastName);
  const [bio, setBio] = useState(location.state.bio ?? "");
  const changed = firstName != user.firstName || lastName != user.lastName || bio != (user.bio ?? "");
  const valid = firstName.length > 0 && lastName.length > 0;

  function revertChanges() {
    setFirstName(user.firstName);
    setLastName(user.lastName);
    setBio(user.bio ?? "");
  }

  useEffect(() => {
    setLoading(false);
    setUser(location.state);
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
      modifiable
        ? <>
          <button type="button" className="multipart" disabled={loading || !changed} onClick={revertChanges}>
            <span className="icon">undo</span>
            <span className="label">Revert changes</span>
          </button>
          <button type="button" className="multipart" disabled={loading || !changed || !valid} onClick={() => {
            const form = new FormData();
            form.set("firstName", firstName);
            form.set("lastName", lastName);
            form.set("bio", bio);
            if (user.profileImage) form.set("profileImage", user.profileImage);
            fetcher.submit(form, { action: "../profile", method: "PUT" });
            setUser({ ...user, firstName, lastName, bio });
          }}>
            <span className="icon">save</span>
            <span className="label">Save changes</span>
          </button>
        </>
        : <>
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
                value={user.email} />
              <div className="flex-row">
                <FancyInputBox name="First name" value={firstName} onInput={e => setFirstName(e.currentTarget.value)} disabled={!modifiable} />
                <FancyInputBox name="Last name" value={lastName} onInput={e => setLastName(e.currentTarget.value)} disabled={!modifiable} />
              </div>
              <FancyInputBox name="Bio" value={bio} onInput={e => setBio(e.currentTarget.value)} disabled={!modifiable} />
              <div className="flex-row">
                <FancyInputScaffold name="Account status">
                  <select name="Account status" value={user.status} onChange={e => {
                    const status = e.currentTarget.value as UserStatus;
                    const form = new FormData();
                    form.set("status", status);
                    fetcher.submit(form, { action: "status", method: "POST" });
                  }}>
                    {[UserStatus.Active, UserStatus.Verify, UserStatus.Blocked].map(status => <option key={status} value={status}>{t(`user.status.${status}`)}</option>)}
                  </select>
                </FancyInputScaffold>
                <FancyInputScaffold name="Roles">
                  <ChipGroup>
                    {user.roles.map(role => <Chip key={role.id}><span>{t(`user.role.${role.roleName}`)}</span></Chip>)}
                    {/* <Chip onClick={() => { }}><span className="icon">add</span></Chip> */}
                  </ChipGroup>
                </FancyInputScaffold>
              </div>
            </>
          } />
      </FormLayoutSection>
      {user.roles.find(role => role.roleName == "ROLE_ARTIST")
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
                {user.albums.map(album => <tr key={album.id} onClick={() => navigate(`/manage/albums/${album.id}`, { state: album })}>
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