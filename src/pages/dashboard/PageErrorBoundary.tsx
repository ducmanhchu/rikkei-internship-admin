import "./PageErrorBoundary.css";
import { useRouteError } from "react-router-dom";

export function PageErrorBoundary() {
  const error = useRouteError();

  console.error(error);

  return <div className="page-error-boundary">
    <span style={{ fontWeight: "bold" }}>An error has occurred</span>
    {Error.isError(error)
      ? <>
        {error instanceof TypeError && error.message == "Failed to fetch" ? <span>Failed to contact to backend. Is the server down?</span> : null}
        {error.stack ? <code>{error.stack}</code> : null}
      </>
      : <>
        <span>{`${error}`}</span>
      </>}
  </div>;
}