function decodeBase64Url(s: string): string {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  return atob(s);
}

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

export function isLoggedIn(): boolean {
  return !!getToken();
}

export function getTokenRole(): string | null {
  const token = getToken();
  if (!token) return null;
  try {
    const payload = JSON.parse(decodeBase64Url(token.split(".")[1]));
    return payload.role ?? null;
  } catch {
    return null;
  }
}

export function logout(): void {
  localStorage.removeItem("token");
}
