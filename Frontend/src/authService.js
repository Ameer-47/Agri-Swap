import { getApiEndpoints } from "./apiConfig";

const TOKEN_STORAGE_KEY = "agriswap_auth_token";
const USER_STORAGE_KEY = "agriswap_auth_user";
const LEGACY_DEMO_USER_KEY = "agriswap_demo_user";

// In-memory cache paired with tab-scoped sessionStorage (no persistent disk token across browser restarts)
let inMemoryToken = null;

export class AuthApiError extends Error {
  constructor(message, { status = 0, code = null, fieldErrors = null, isNetworkError = false } = {}) {
    super(message);
    this.name = "AuthApiError";
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
    this.isNetworkError = isNetworkError;
  }
}

export function getStoredToken() {
  if (inMemoryToken) return inMemoryToken;
  try {
    const token = sessionStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
      inMemoryToken = token;
      return token;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function getStoredUser() {
  try {
    const raw = sessionStorage.getItem(USER_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    }
  } catch {
    // ignore storage/parse errors
  }
  return null;
}

export function saveAuthSession(token, user) {
  inMemoryToken = token || null;
  const safeUser = user
    ? {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role || "Member",
        avatar: user.avatar || undefined,
        authProviders: Array.isArray(user.authProviders) ? user.authProviders : undefined,
        createdAt: user.createdAt,
        authType: "jwt",
      }
    : null;

  try {
    if (token) {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    }
    if (safeUser) {
      sessionStorage.setItem(USER_STORAGE_KEY, JSON.stringify(safeUser));
    } else {
      sessionStorage.removeItem(USER_STORAGE_KEY);
    }
    // Remove any legacy demo session once authenticated via backend JWT
    localStorage.removeItem(LEGACY_DEMO_USER_KEY);
  } catch {
    // ignore storage errors
  }
  return safeUser;
}

export function clearAuthSession() {
  inMemoryToken = null;
  try {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    sessionStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(LEGACY_DEMO_USER_KEY);
  } catch {
    // ignore storage errors
  }
}

/**
 * Sends a JSON request across configured API endpoint candidates.
 * Retries fallback candidates ONLY on network/transport errors (never on 4xx/5xx API responses).
 */
async function requestAuthApi(apiPath, { method = "GET", body = null, token = null } = {}) {
  const candidates = getApiEndpoints(apiPath);

  for (const url of candidates) {
    let response;
    try {
      response = await fetch(url, {
        method,
        headers: {
          ...(body ? { "Content-Type": "application/json" } : {}),
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch {
      continue;
    }

    const data = await response.json().catch(() => null);

    // Retry next candidate when a dev proxy/gateway fails to reach the backend (5xx without API JSON)
    if (response.status >= 500 && !data) {
      continue;
    }

    if (!response.ok) {
      const defaultMsg =
        response.status === 404
          ? "This email is not registered. Please create an account."
          : response.status === 401
          ? "Incorrect password. Please try again."
          : response.status === 409
          ? "An account with this email already exists."
          : response.status >= 500
          ? "Unable to connect to the server. Please try again later."
          : "Unable to complete authentication request.";

      throw new AuthApiError(data?.message || defaultMsg, {
        status: response.status,
        code: data?.code || null,
        fieldErrors: data?.errors || null,
      });
    }

    if (!data) {
      continue;
    }

    if (data.success === false) {
      throw new AuthApiError(data?.message || "Authentication failed.", {
        status: response.status,
        code: data?.code || null,
        fieldErrors: data?.errors || null,
      });
    }

    return data;
  }

  throw new AuthApiError(
    "Unable to connect to the server. Please try again later.",
    { status: 0, code: "SERVER_UNAVAILABLE", isNetworkError: true, fieldErrors: null }
  );
}

export async function signupUser({ name, email, password, confirmPassword }) {
  const data = await requestAuthApi("/api/auth/signup", {
    method: "POST",
    body: { name, email, password, confirmPassword },
  });
  return {
    user: data.user,
    message: data.message || "Account created successfully.",
  };
}

export async function loginUser({ email, password }) {
  const data = await requestAuthApi("/api/auth/login", {
    method: "POST",
    body: { email, password },
  });
  const savedUser = saveAuthSession(data.token, data.user);
  return { token: data.token, expiresIn: data.expiresIn, user: savedUser };
}

export async function loginWithGoogle(credential) {
  const data = await requestAuthApi("/api/auth/google", {
    method: "POST",
    body: { credential },
  });
  const savedUser = saveAuthSession(data.token, data.user);
  return { token: data.token, expiresIn: data.expiresIn, user: savedUser };
}

export async function fetchAuthenticatedUser() {
  const token = getStoredToken();
  if (!token) {
    return null;
  }
  const data = await requestAuthApi("/api/auth/me", {
    method: "GET",
    token,
  });
  return saveAuthSession(token, data.user);
}
