import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;

type ApiErrorDetail = string | { msg?: string; message?: string } | Array<{ msg?: string; message?: string }>;

function isErrorDetailObject(detail: ApiErrorDetail | undefined): detail is { msg?: string; message?: string } {
  return typeof detail === "object" && detail !== null && !Array.isArray(detail);
}

export function getApiErrorMessage(error: unknown, fallback = "Something went wrong") {
  if (axios.isAxiosError(error)) {
    const detail = (error.response?.data as { detail?: ApiErrorDetail } | undefined)?.detail;

    if (typeof detail === "string") {
      return detail;
    }

    if (Array.isArray(detail)) {
      const messages = detail
        .map((item) => item.msg || item.message)
        .filter(Boolean);

      if (messages.length > 0) {
        return messages.join(", ");
      }
    }

    if (isErrorDetailObject(detail) && (detail.msg || detail.message)) {
      return detail.msg || detail.message || fallback;
    }

    if (error.message) {
      return error.message;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}
