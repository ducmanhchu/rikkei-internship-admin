import "./Users.css";
import { useFetcher, useLoaderData, useNavigate } from "react-router-dom";
import { ManageLayout } from "../../../../layouts/ManageLayout.js";
import { Id, User, UserStatus } from "../../../../services/types.js";
import { FilterColumnHeader } from "../../../../components/manage/FilterColumnHeader.js";
import { Chip } from "../../../../components/misc/Chip.js";
import { ChipGroup } from "../../../../components/misc/ChipGroup.js";
import { Moment } from "../../../../components/misc/Moment.js";
import { useTranslation } from "react-i18next";

export function Users() {
  const [t] = useTranslation();
  const fetcher = useFetcher();
  const navigate = useNavigate();
  const data = useLoaderData() as Id<User>[];

  function navigateToUser(user: Id<User>) {
    navigate(`${user.id}`, { state: user });
  }

  return <ManageLayout
    leading={<></>}
    actions={<></>}
  >
    <table className="users sticky-header">
      <colgroup>
        <col className="profileImage" />
        <col className="id" />
        <col className="email" />
        <col className="name" />
        <col className="status" />
        <col className="roles" />
        <col className="datetime" />
        <col className="datetime" />
      </colgroup>
      <thead>
        <tr>
          <th><FilterColumnHeader filter={null} onChangeFilter={() => { }} clickable={false} /></th>
          <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>#</FilterColumnHeader></th>
          <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Email</FilterColumnHeader></th>
          <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Name</FilterColumnHeader></th>
          <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Status</FilterColumnHeader></th>
          <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Roles</FilterColumnHeader></th>
          <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Creation time</FilterColumnHeader></th>
          <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Last updated</FilterColumnHeader></th>
        </tr>
      </thead>
      <tbody>
        {data.map(user => <tr key={user.id} onClick={() => navigateToUser(user)}>
          <td><button type="button" className="profileImage" onClick={e => {
            e.preventDefault();
            e.stopPropagation();
            navigateToUser(user);
          }}><img src={user.profileImage ?? undefined} /></button></td>
          <td className="center"><span>{user.id}</span></td>
          <td><span>{user.email}</span></td>
          <td><span>{user.firstName} {user.lastName}</span></td>
          <td>
            <ChipGroup>
              <Chip className="status-button" popoverTarget="status-popover" onClick={e => e.stopPropagation()}><span className="icon">arrow_drop_down</span><span>{t(`user.status.${user.status}`)}</span></Chip>
              <div id="status-popover" popover="auto">
                <div className="status-items">
                  {[UserStatus.Active, UserStatus.Verify, UserStatus.Blocked].map(item => <Chip key={item} onClick={e => {
                    e.stopPropagation();
                    const form = new FormData();
                    form.set("status", item);
                    fetcher.submit(form, { action: `${user.id}/status`, method: "POST" });
                  }}>{t(`user.status.${item}`)}</Chip>)}
                </div>
              </div>
            </ChipGroup>
          </td>
          <td><ChipGroup>{user.roles.map(role => <Chip key={role.id}>{t(`user.role.${role.roleName}`)}</Chip>)}</ChipGroup></td>
          <td><span><Moment utc={Date.parse(user.createdAt)} /></span></td>
          <td><span><Moment utc={Date.parse(user.updatedAt)} /></span></td>
        </tr>)}
      </tbody>
    </table>
  </ManageLayout>
}