import { useNavigate } from "react-router-dom";
import { Card } from "../../../components/card/Card";
import { manageRoute } from "../../../routes/dashboard/manage";

export function Manage() {
  const navigate = useNavigate();

  // TODO: convert from inline style to stylesheet
  return <>
    <div style={{
      padding: "8px",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))"
    }}>
      {manageRoute.children.map((e) => {
        if (e.index) return;
        const label = e.label ?? e.id ?? e.path ?? "n/a";
        const path = e.path;

        return <Card key={e.index ?? e.id ?? e.path} onClick={() => navigate(path)}>
          <span className="icon" style={{
            display: "block",
            fontSize: "48px",
            padding: "16px 0 0"
          }}>{e.icon ?? "question_mark"}</span>
          <h1>{label}</h1>
        </Card>;
      })}
    </div>
  </>;
}