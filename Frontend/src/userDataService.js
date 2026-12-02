import { getApiEndpoints } from "./apiConfig";
import { AuthApiError, getStoredToken } from "./authService";

export const DEFAULT_USER_PREFERENCES = {
  substitutionStrategy: "balanced",
  substitutionSortBy: "score",
  substitutionAvailability: "all",
  substitutionUnit: "kg",
  shockHorizonDays: 7,
  preferredCommodity: "Tomato",
  preferredState: "All",
  preferredDistrict: "All",
  preferredMarket: "All",
  pricePredictionPeriod: "7d",
  priceDateRange: "30d",
};

async function requestProtectedApi(apiPath, { method = "GET", body = null, tokenOverride = null } = {}) {
  const token = tokenOverride || getStoredToken();
  if (!token) {
    throw new AuthApiError("Please sign in to access your saved data.", {
      status: 401,
      code: "TOKEN_MISSING",
    });
  }

  const candidates = getApiEndpoints(apiPath);

  for (const url of candidates) {
    let response;
    try {
      response = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          ...(body !== null ? { "Content-Type": "application/json" } : {}),
        },
        body: body !== null ? JSON.stringify(body) : undefined,
      });
    } catch {
      continue;
    }

    const data = await response.json().catch(() => null);

    if (response.status >= 500 && !data) {
      continue;
    }

    if (!response.ok) {
      const fallback =
        response.status === 401
          ? "Session expired. Please sign in again."
          : response.status === 403
          ? "Access denied."
          : response.status >= 500
          ? "Unable to connect to the server. Please try again later."
          : "Unable to update user data.";

      throw new AuthApiError(data?.message || fallback, {
        status: response.status,
        code: data?.code || null,
        fieldErrors: data?.errors || null,
      });
    }

    if (!data) {
      continue;
    }

    if (data.success === false) {
      throw new AuthApiError(data?.message || "Failed to process user data.", {
        status: response.status,
        code: data?.code || null,
      });
    }

    return data;
  }

  throw new AuthApiError(
    "Unable to connect to the server. Please try again later.",
    { status: 0, code: "SERVER_UNAVAILABLE", isNetworkError: true }
  );
}

export async function fetchUserData() {
  const res = await requestProtectedApi("/api/user/data", { method: "GET" });
  return res.data;
}

export async function saveUserBasket({ basket, monthlyBudget }) {
  const res = await requestProtectedApi("/api/user/data/basket", {
    method: "PUT",
    body: { basket, monthlyBudget },
  });
  return res.data;
}

export async function clearUserBasket() {
  const res = await requestProtectedApi("/api/user/data/basket", {
    method: "DELETE",
  });
  return res.data;
}

export async function updateUserPreferences({ preferences, monthlyBudget }) {
  const body = {};
  if (preferences && typeof preferences === "object") {
    body.preferences = preferences;
  }
  if (monthlyBudget !== undefined) {
    body.monthlyBudget = monthlyBudget;
  }
  const res = await requestProtectedApi("/api/user/data/preferences", {
    method: "PATCH",
    body,
  });
  return res.data;
}

export async function saveUserSubstitutionChoice(choice) {
  const res = await requestProtectedApi("/api/user/data/substitutions/save", {
    method: "POST",
    body: choice,
  });
  return res.data;
}

export async function recordUserHistoryEntry(entry) {
  const res = await requestProtectedApi("/api/user/data/history", {
    method: "POST",
    body: entry,
  });
  return res.data;
}
