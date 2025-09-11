import { Outlet, useLoaderData } from "react-router-dom";
import { DashboardLayout } from "../../layouts/DashboardLayout.js";
import { Id, User } from "../../services/types.js";

export function Dashboard() {
  const user = useLoaderData() as Id<User>;

  return <DashboardLayout user={user}>
    <Outlet />
  </DashboardLayout>;
}