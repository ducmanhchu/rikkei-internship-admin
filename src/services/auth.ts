import { redirect } from "react-router-dom";

const tokenKey = "service-access-token";
const base = "http://localhost:8080/";

export function getAuthTokenOrRedirect(): string {
  const token = localStorage.getItem(tokenKey);
  if (token == null) throw redirect("/login");
  return `Bearer ${token}`;
}

export async function login(email: string, password: string) {
  const response = await fetch(base + "api/v1/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
    headers: {
      "content-type": "application/json;charset=UTF-8",
    },
  });

  if (!response.ok) throw await response.json();
  const { data: { accessToken, user, roles } } = await response.json();
  localStorage.setItem(tokenKey, accessToken as string);
}

export async function logout() {
  const token = localStorage.getItem(tokenKey);
  if (token == null) return;

  const response = await fetch(base + "api/v1/auth/logout", {
    method: "POST",
    body: JSON.stringify({ token }),
    headers: {
      "content-type": "application/json;charset=UTF-8",
    },
  });

  if (!response.ok) {
    const json = await response.json();
    if (json.status == "BAD_REQUEST") return;
    throw json;
  }

  localStorage.removeItem(tokenKey);
}
