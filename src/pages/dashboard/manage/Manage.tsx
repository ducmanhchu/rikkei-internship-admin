import { useNavigate } from "react-router-dom";
import { Card } from "../../../components/card/Card.js";

function ManageCard({ path, icon, label }: { path: string, icon: string, label: string }) {
  // TODO: convert from inline style to stylesheet
  const navigate = useNavigate();

  return <Card onClick={() => navigate(path)}>
    <span className="icon" style={{
      display: "block",
      fontSize: "48px",
      padding: "16px 0 0"
    }}>{icon}</span>
    <h1>{label}</h1>
  </Card>;
}

export function Manage() {
  return <>
    <div style={{
      padding: "8px",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
      gap: "8px"
    }}>
      <ManageCard path="users" icon="group" label="Users" />
      <ManageCard path="banners" icon="ad" label="Banners" />
      <ManageCard path="genres" icon="genres" label="Genres" />
      <ManageCard path="albums" icon="album" label="Albums" />
      <ManageCard path="songs" icon="music_note" label="Songs" />
      <ManageCard path="subscriptionPlans" icon="paid" label="Subscription plans" />
    </div>
  </>;
}