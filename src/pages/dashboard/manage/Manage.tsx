import { useNavigate } from "react-router-dom";
import { Card } from "../../../components/card/Card.js";
import { useTranslation } from "react-i18next";

function ManageCard({ path, icon }: { path: string, icon: string }) {
  // TODO: convert from inline style to stylesheet
  const [t] = useTranslation();
  const navigate = useNavigate();

  return <Card onClick={() => navigate(path)}>
    <span className="icon" style={{
      display: "block",
      fontSize: "48px",
      padding: "16px 0 0"
    }}>{icon}</span>
    <h1>{t(`route.manage.${path}.$`)}</h1>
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
      <ManageCard path="users" icon="group" />
      <ManageCard path="banners" icon="ad" />
      <ManageCard path="genres" icon="genres" />
      <ManageCard path="albums" icon="album" />
      <ManageCard path="songs" icon="music_note" />
      <ManageCard path="subscriptionPlans" icon="paid" />
    </div>
  </>;
}