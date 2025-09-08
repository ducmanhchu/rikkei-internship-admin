import { Outlet } from "react-router-dom";
import { DashboardLayout } from "../../layouts/DashboardLayout.js";

export function Dashboard() {
  return <DashboardLayout>
    <Outlet />
  </DashboardLayout>;
}