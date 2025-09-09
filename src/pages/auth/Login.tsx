import "./Login.css";
import { Form, useActionData } from "react-router-dom";
import { FancyInputBox } from "../../components/input/FancyInputBox.js";
import { useEffect, useState } from "react";
import { Note } from "../../components/misc/Note.js";

export function Login() {
  const error = useActionData() as { status: string, code: string, data: any };
  const [loading, setLoading] = useState(false);
  const hasError = !loading && !!error;

  useEffect(() => { setLoading(false) }, [error]);

  return <div className="login-page">
    <div className="info">
      <h1>Login</h1>
      <p>Welcome to admin's panel</p>
    </div>
    <Form method="POST" style={{}}>
      <FancyInputBox
        className={hasError ? "scheme-red" : "scheme-normal"}
        disabled={loading}
        name="Email"
        placeholder="example@example.com"
        support="Only accounts with admin role are allowed" />
      <FancyInputBox
        className={hasError ? "scheme-red" : "scheme-normal"}
        disabled={loading}
        name="Password"
        type="password" />
      {
        hasError
          ? <Note>{
            (() => {
              switch (error.status) {
                case "BAD_REQUEST": return "Email or password is invalid";
                default: return error.status;
              }
            })()
          }</Note>
          : null
      }
      <button type="submit" className="multipart no-collapse" disabled={loading} onClick={() => setTimeout(() => setLoading(true))}>
        <span className="icon">login</span>
        <span className="label">Login</span>
      </button>
    </Form>
  </div>;
}