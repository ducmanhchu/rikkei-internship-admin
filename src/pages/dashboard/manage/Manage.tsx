import { useNavigate } from "react-router-dom";
import { Card } from "../../../components/card/Card.js";

export function Manage() {
  const navigate = useNavigate();

  // TODO: convert from inline style to stylesheet
  return <>
    <div style={{
      padding: "8px",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
      gap: "8px"
    }}>
      <Card onClick={() => navigate("banners")}>
        <span className="icon" style={{
          display: "block",
          fontSize: "48px",
          padding: "16px 0 0"
        }}>ad</span>
        <h1>Banners</h1>
      </Card>
      <Card onClick={() => navigate("genres")}>
        <span className="icon" style={{
          display: "block",
          fontSize: "48px",
          padding: "16px 0 0"
        }}>genres</span>
        <h1>Genres</h1>
      </Card>
      <Card onClick={() => navigate("subscriptionPlans")}>
        <span className="icon" style={{
          display: "block",
          fontSize: "48px",
          padding: "16px 0 0"
        }}>paid</span>
        <h1>Subscription plans</h1>
      </Card>
    </div>
  </>;
}