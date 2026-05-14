import type { Survey, SurveyLoadResult, SurveySubmission } from "./types";

const API_BASE_URL =
  process.env.API_BASE_URL ?? "https://cpc-oscar-api-staging.azurewebsites.net";

export class ApiError extends Error {
  constructor(
    public status: number,
    public body: unknown,
    message?: string,
  ) {
    super(message ?? `API request failed (${status})`);
  }
}

function buildUrl(path: string): string {
  return new URL(path.startsWith("/") ? path : `/${path}`, API_BASE_URL).toString();
}

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(buildUrl(path), {
    ...init,
    headers: {
      Accept: "application/json",
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    let body: unknown;
    try {
      body = await response.json();
    } catch {
      body = await response.text();
    }
    throw new ApiError(response.status, body);
  }

  if (response.status === 204) return undefined as T;

  const ct = response.headers.get("content-type") ?? "";
  if (ct.includes("application/json")) return (await response.json()) as T;
  return (await response.text()) as unknown as T;
}

export async function getSurveyByToken(
  token: string,
): Promise<SurveyLoadResult> {
  try {
    const survey = await apiFetch<Survey>(`/surveys/link/${token}`);
    return { kind: "ok", survey };
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 404) return { kind: "not-found" };
      if (error.status === 409) return { kind: "completed" };
      return { kind: "error", message: String(error.body) };
    }
    return { kind: "error", message: "Network error" };
  }
}

export async function submitSurveyResponse(
  submission: SurveySubmission,
): Promise<void> {
  await apiFetch<void>("/survey-responses", {
    method: "POST",
    body: JSON.stringify(submission),
  });
}
