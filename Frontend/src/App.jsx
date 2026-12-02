import { useState, useEffect, useLayoutEffect, useMemo, useRef, useCallback, lazy, Suspense } from "react";
import "./App.css";
import { buildApiUrl } from "./apiConfig";
import {
  getStoredToken,
  getStoredUser,
  clearAuthSession,
  fetchAuthenticatedUser,
  AuthApiError
} from "./authService";
import {
  DEFAULT_USER_PREFERENCES,
  fetchUserData,
  saveUserBasket,
  clearUserBasket,
  updateUserPreferences,
  saveUserSubstitutionChoice,
  recordUserHistoryEntry
} from "./userDataService";

// Lazy-loaded major route pages for code splitting & faster initial page load
const PriceAnalytics = lazy(() => import("./PriceAnalytics"));
const FoodSubstitution = lazy(() => import("./FoodSubstitution"));
const PriceShockImpact = lazy(() => import("./PriceShockImpact"));
import AuthPage from "./AuthPage";
import "./Auth.css";

// Clean, Modern SVG Icons
function IconShock() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}

function IconDashboard() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function IconBasket() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10h16l-2 10H6L4 10z" />
      <path d="M12 3v7" />
      <path d="M8 5l4-2 4 2" />
    </svg>
  );
}

function IconSwap() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M3 21v-5h5" />
      <path d="M9 15c0-3.5 2.5-6 6-6 0 3.5-2.5 6-6 6z" />
      <path d="M8 16l3.5-3.5" />
    </svg>
  );
}

function IconChart() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="M7 16l4-5 4 3 6-8" />
      <circle cx="7" cy="16" r="1.5" fill="currentColor" />
      <circle cx="11" cy="11" r="1.5" fill="currentColor" />
      <circle cx="15" cy="14" r="1.5" fill="currentColor" />
      <circle cx="21" cy="6" r="1.5" fill="currentColor" />
    </svg>
  );
}

function IconCamera() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

function IconSearch() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function IconArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function IconTrash() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

function IconSparkles() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
    </svg>
  );
}

function IconLogout() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="topbar-logout-icon">
      <path d="M10 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20H10" />
      <g className="topbar-logout-arrow">
        <path d="M16 16.5 20.5 12 16 7.5" />
        <path d="M20.5 12H9.5" />
      </g>
    </svg>
  );
}

function IconChevronDown({ rotated = false }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`topbar-profile-chevron${rotated ? " rotated" : ""}`}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

// Displays Google profile image when available with clean initial-letter fallback
function TopbarUserAvatar({ user }) {
  const [imgFailed, setImgFailed] = useState(false);
  const avatarUrl = typeof user?.avatar === "string" ? user.avatar.trim() : "";
  const initial = user?.name ? user.name.trim().charAt(0).toUpperCase() : "U";

  if (avatarUrl && !imgFailed) {
    return (
      <div className="topbar-user-avatar-wrap" title={user?.email || user?.name || "Authenticated user"}>
        <img
          src={avatarUrl}
          alt={user?.name || "User profile"}
          className="topbar-user-avatar-img"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div className="topbar-user-avatar-initial" title={user?.email || user?.name || "Authenticated user"}>
      {initial}
    </div>
  );
}

// Loading fallback component matching AGRI-SWAP visual theme for code-split pages
function PageLoadingFallback({ pageName = "page" }) {
  return (
    <div className="page-lazy-fallback-container" role="status" aria-live="polite">
      <div className="page-lazy-fallback-card">
        <div className="page-lazy-spinner" />
        <div className="page-lazy-text-block">
          <h3 className="page-lazy-title">Loading {pageName}...</h3>
          <p className="page-lazy-subtext">Preparing insights and analytics</p>
        </div>
      </div>
    </div>
  );
}

// Module-level in-memory caches for fast dashboard switching
const DASHBOARD_SUBS_CACHE = { data: null };
const DASHBOARD_PRICES_CACHE = new Map();

const APP_PAGE_HASHES = {
  "Dashboard": "#dashboard",
  "My Food Basket": "#my-food-basket",
  "Price Shock Impact": "#price-shock-impact",
  "Food Substitution": "#food-substitution",
  "Price Analytics": "#price-analytics",
};

const HASH_TO_APP_PAGE = Object.fromEntries(
  Object.entries(APP_PAGE_HASHES).map(([page, hash]) => [hash, page])
);

function getAppPageFromHash(hash) {
  if (typeof hash !== "string") return null;
  return HASH_TO_APP_PAGE[hash.trim().toLowerCase()] || null;
}

function readWindowScrollY() {
  return Math.max(
    0,
    Math.round(
      window.scrollY ??
      window.pageYOffset ??
      document.documentElement?.scrollTop ??
      document.body?.scrollTop ??
      0
    )
  );
}

function writeWindowScrollYInstant(y) {
  const targetY = Math.max(0, Math.round(y));
  try {
    window.scrollTo({ top: targetY, left: 0, behavior: "instant" });
  } catch {
    window.scrollTo(0, targetY);
  }
  const htmlEl = document.documentElement;
  if (htmlEl) {
    const prevBehavior = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = "auto";
    htmlEl.scrollTop = targetY;
    htmlEl.style.scrollBehavior = prevBehavior;
  }
  if (document.body) {
    document.body.scrollTop = targetY;
  }
}

function App() {
  // Navigation (restores valid authenticated page hash or defaults to Dashboard)
  const [activePage, setActivePage] = useState(() => {
    if (typeof window !== "undefined") {
      return getAppPageFromHash(window.location.hash) || "Dashboard";
    }
    return "Dashboard";
  });

  // Remove legacy global storage keys so shared browser storage can never leak across accounts
  const clearLegacyBrowserStorage = useCallback(() => {
    try {
      localStorage.removeItem("agriswap_basket");
      localStorage.removeItem("agriswap_budget");
      localStorage.removeItem("agriswap_demo_user");
    } catch {
      // ignore storage errors
    }
  }, []);

  // Authentication Session (Restores verified JWT session from tab-scoped sessionStorage)
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const token = getStoredToken();
      const storedUser = getStoredUser();
      if (token && storedUser) {
        return storedUser;
      }
      return null;
    } catch {
      return null;
    }
  });

  // Verify stored JWT token against GET /api/auth/me on mount
  useEffect(() => {
    const token = getStoredToken();
    if (!token) return;

    let cancelled = false;
    fetchAuthenticatedUser()
      .then((verifiedUser) => {
        if (!cancelled && verifiedUser) {
          setCurrentUser(verifiedUser);
        }
      })
      .catch((err) => {
        if (cancelled) return;
        if (err instanceof AuthApiError && err.status === 401) {
          clearAuthSession();
          setCurrentUser(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Visited pages tracking for lazy mounting and fast keep-alive navigation
  const [visitedPages, setVisitedPages] = useState(() => new Set([activePage]));

  useEffect(() => {
    setVisitedPages((prev) => {
      if (prev.has(activePage)) return prev;
      const next = new Set(prev);
      next.add(activePage);
      return next;
    });
  }, [activePage]);

  const sidebarRef = useRef(null);
  const pageContentRef = useRef(null);
  const profileMenuRef = useRef(null);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  // Close responsive topbar profile menu on route/auth changes, Escape, outside click, or desktop resize
  useEffect(() => {
    setIsProfileMenuOpen(false);
  }, [activePage, currentUser]);

  useEffect(() => {
    if (!isProfileMenuOpen) return;

    const handleOutsideClick = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setIsProfileMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsProfileMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsProfileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick, { passive: true });
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isProfileMenuOpen]);

  // Track and restore scroll positions separately for all authenticated pages
  const pageScrollPositionsRef = useRef({});
  const isRestoringScrollRef = useRef(false);
  const activePageRef = useRef(activePage);
  const currentUserRef = useRef(currentUser);

  useEffect(() => {
    activePageRef.current = activePage;
  }, [activePage]);

  useEffect(() => {
    currentUserRef.current = currentUser;
  }, [currentUser]);

  // Central route transition helper preserving outgoing scroll & pushing browser history
  const navigateToPage = useCallback((nextPage, { pushHistory = true } = {}) => {
    if (!nextPage || !APP_PAGE_HASHES[nextPage]) return;
    if (nextPage === activePageRef.current) return;

    if (currentUserRef.current && !isRestoringScrollRef.current) {
      pageScrollPositionsRef.current[activePageRef.current] = readWindowScrollY();
    }

    activePageRef.current = nextPage;
    if (pushHistory && typeof window !== "undefined") {
      try {
        window.history.pushState({ agriswapPage: nextPage }, "", APP_PAGE_HASHES[nextPage]);
      } catch {
        window.location.hash = APP_PAGE_HASHES[nextPage];
      }
    }
    setActivePage(nextPage);
  }, []);

  const resetUserScopedState = useCallback(() => {
    DASHBOARD_SUBS_CACHE.data = null;
    DASHBOARD_PRICES_CACHE.clear();
    setBasket([]);
    setMonthlyBudget(5000);
    setUserPreferences({ ...DEFAULT_USER_PREFERENCES });
    setSavedSubstitutions([]);
    setSearchHistory([]);
    setFoodForm({ name: "", quantity: 1, unit: "kg", monthlyUsage: "" });
    setEditingItemId(null);
    setBasketSearch("");
    setBasketError("");
    setTypedFood("");
    setActiveFood(null);
    setInputError("");
    setSelectedCommodity("Tomato");
    setSelectedState("");
    setSelectedDistrict("");
    setRecommendations([]);
    setPrices([]);
    setSelectedImage(null);
    setPrediction(null);
    setImageError("");
    setHasLoadedUserData(false);
    setIsSavingBasket(false);
  }, []);

  const handleAuthSuccess = (userData) => {
    clearLegacyBrowserStorage();
    resetUserScopedState();
    isRestoringScrollRef.current = false;
    pageScrollPositionsRef.current = {};
    activePageRef.current = "Dashboard";
    setActivePage("Dashboard");
    setVisitedPages(new Set(["Dashboard"]));
    setError("");
    currentUserRef.current = userData;
    setIsUserDataLoading(true);
    setCurrentUser(userData);
    if (typeof window !== "undefined") {
      writeWindowScrollYInstant(0);
      try {
        window.history.replaceState({ agriswapPage: "Dashboard" }, "", "#dashboard");
      } catch {
        window.location.hash = "#dashboard";
      }
    }
  };

  const handleLogout = useCallback(() => {
    setIsProfileMenuOpen(false);
    isRestoringScrollRef.current = false;
    clearAuthSession();
    clearLegacyBrowserStorage();
    if (budgetSaveTimerRef.current) {
      clearTimeout(budgetSaveTimerRef.current);
      budgetSaveTimerRef.current = null;
    }
    resetUserScopedState();
    setIsUserDataLoading(false);
    pageScrollPositionsRef.current = {};
    activePageRef.current = "Dashboard";
    setActivePage("Dashboard");
    setError("");
    setVisitedPages(new Set(["Dashboard"]));
    currentUserRef.current = null;
    setCurrentUser(null);
    if (typeof window !== "undefined") {
      writeWindowScrollYInstant(0);
      try {
        window.history.replaceState(null, "", "#login");
      } catch {
        window.location.hash = "#login";
      }
    }
  }, [clearLegacyBrowserStorage, resetUserScopedState]);

  // Isolate left sidebar wheel scrolling from right-side main page content
  useEffect(() => {
    const sidebar = sidebarRef.current;
    if (!sidebar) return;

    const handleSidebarWheel = (e) => {
      // In mobile view (<= 768px), sidebar is in standard document flow
      if (window.innerWidth <= 768) return;

      const { scrollTop, scrollHeight, clientHeight } = sidebar;
      const maxScroll = scrollHeight - clientHeight;

      if (maxScroll > 0) {
        let deltaY = e.deltaY;
        if (e.deltaMode === 1) {
          deltaY *= 20; // convert lines to pixels
        } else if (e.deltaMode === 2) {
          deltaY *= clientHeight; // convert pages to pixels
        }
        sidebar.scrollTop += deltaY;
      }

      // Prevent wheel event from chaining to window/document,
      // completely isolating sidebar scrolling from the right-side content
      e.preventDefault();
      e.stopPropagation();
    };

    sidebar.addEventListener("wheel", handleSidebarWheel, { passive: false });
    return () => {
      sidebar.removeEventListener("wheel", handleSidebarWheel);
    };
  }, []);

  // Browser Back/Forward support synchronized with per-route scroll restoration
  useEffect(() => {
    if (!currentUser || typeof window === "undefined") return;

    const prevScrollRestoration = window.history.scrollRestoration;
    try {
      window.history.scrollRestoration = "manual";
    } catch {
      // ignore unsupported environments
    }

    if (!getAppPageFromHash(window.location.hash)) {
      try {
        window.history.replaceState(
          { agriswapPage: activePageRef.current },
          "",
          APP_PAGE_HASHES[activePageRef.current] || "#dashboard"
        );
      } catch {
        // ignore history errors
      }
    }

    const handlePopState = (event) => {
      if (!currentUserRef.current) return;
      const candidatePage =
        event.state?.agriswapPage && APP_PAGE_HASHES[event.state.agriswapPage]
          ? event.state.agriswapPage
          : getAppPageFromHash(window.location.hash) || "Dashboard";
      if (candidatePage !== activePageRef.current) {
        navigateToPage(candidatePage, { pushHistory: false });
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      try {
        window.history.scrollRestoration = prevScrollRestoration || "auto";
      } catch {
        // ignore
      }
    };
  }, [currentUser, navigateToPage]);

  // Track user scroll position per active authenticated page without interfering with restoration
  useEffect(() => {
    const handleScroll = () => {
      if (!currentUserRef.current || isRestoringScrollRef.current) return;
      pageScrollPositionsRef.current[activePageRef.current] = readWindowScrollY();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Restore saved scroll position when switching pages (including async lazy/fetched content growth)
  useLayoutEffect(() => {
    if (!currentUser) {
      isRestoringScrollRef.current = false;
      return;
    }

    const targetScroll = pageScrollPositionsRef.current[activePage] ?? 0;
    let cancelled = false;
    let settleTimerId = null;
    let observer = null;
    let rafId = null;

    isRestoringScrollRef.current = true;
    writeWindowScrollYInstant(targetScroll);

    const stopRestoring = () => {
      if (cancelled) return;
      cancelled = true;
      isRestoringScrollRef.current = false;
      if (rafId) cancelAnimationFrame(rafId);
      if (settleTimerId) clearTimeout(settleTimerId);
      if (observer) observer.disconnect();
    };

    const cancelOnUserScroll = (e) => {
      if (e.type === "keydown") {
        const scrollKeys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "];
        if (!scrollKeys.includes(e.key)) return;
      }
      stopRestoring();
    };

    window.addEventListener("wheel", cancelOnUserScroll, { passive: true });
    window.addEventListener("touchstart", cancelOnUserScroll, { passive: true });
    window.addEventListener("pointerdown", cancelOnUserScroll, { passive: true });
    window.addEventListener("keydown", cancelOnUserScroll);

    rafId = requestAnimationFrame(() => {
      if (cancelled) return;
      writeWindowScrollYInstant(targetScroll);

      const contentEl = pageContentRef.current;
      if (targetScroll > 0 && contentEl && typeof ResizeObserver !== "undefined") {
        observer = new ResizeObserver(() => {
          if (cancelled) return;
          writeWindowScrollYInstant(targetScroll);
        });
        observer.observe(contentEl);
      }

      // Allow async Suspense / data expansion up to 500ms for targetScroll > 0, or settle quickly for 0
      const settleDelayMs = targetScroll > 0 ? 500 : 80;
      settleTimerId = setTimeout(() => {
        if (!cancelled) {
          writeWindowScrollYInstant(targetScroll);
          stopRestoring();
        }
      }, settleDelayMs);
    });

    return () => {
      window.removeEventListener("wheel", cancelOnUserScroll);
      window.removeEventListener("touchstart", cancelOnUserScroll);
      window.removeEventListener("pointerdown", cancelOnUserScroll);
      window.removeEventListener("keydown", cancelOnUserScroll);
      stopRestoring();
    };
  }, [activePage, currentUser]);

  // API Data
  const [recommendations, setRecommendations] = useState([]);
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");

  // Option A: Image Upload & Prediction
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [imageError, setImageError] = useState("");
  const [imageLoadingText, setImageLoadingText] = useState("");
  const isSubmittingImageRef = useRef(false);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // Option B: Manual Food Name Input
  const [typedFood, setTypedFood] = useState("");
  const [activeFood, setActiveFood] = useState(null);
  const [inputError, setInputError] = useState("");

  // Price Filters
  const [selectedCommodity, setSelectedCommodity] = useState("Tomato");
  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");


  // Memoized navigation callbacks for Price Shock Impact to prevent re-renders
  const handleNavigateToSubstitutionFromShock = useCallback((foodName) => {
    if (foodName) setTypedFood(foodName);
    navigateToPage("Food Substitution");
  }, [navigateToPage]);

  const handleNavigateToPricesFromShock = useCallback((commodityName) => {
    if (commodityName) setSelectedCommodity(commodityName);
    navigateToPage("Price Analytics");
  }, [navigateToPage]);

  // User-Scoped Persisted State (Hydrated exclusively from MongoDB Atlas via JWT API)
  const [basket, setBasket] = useState([]);
  const [monthlyBudget, setMonthlyBudget] = useState(5000);
  const [userPreferences, setUserPreferences] = useState(() => ({ ...DEFAULT_USER_PREFERENCES }));
  const [savedSubstitutions, setSavedSubstitutions] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  const [isUserDataLoading, setIsUserDataLoading] = useState(() => Boolean(getStoredToken()));
  const [hasLoadedUserData, setHasLoadedUserData] = useState(false);
  const [isSavingBasket, setIsSavingBasket] = useState(false);
  const budgetSaveTimerRef = useRef(null);

  const [foodForm, setFoodForm] = useState({
    name: "",
    quantity: 1,
    unit: "kg",
    monthlyUsage: ""
  });

  const [editingItemId, setEditingItemId] = useState(null);
  const [basketSearch, setBasketSearch] = useState("");
  const [basketError, setBasketError] = useState("");

  // Load authenticated user's persisted MongoDB data on initial mount & whenever user changes
  useEffect(() => {
    clearLegacyBrowserStorage();
    const userId = currentUser?.id;
    const token = getStoredToken();
    if (!userId || !token) {
      setIsUserDataLoading(false);
      setHasLoadedUserData(false);
      return;
    }

    let cancelled = false;
    setIsUserDataLoading(true);
    setBasketError("");

    fetchUserData()
      .then((persisted) => {
        if (cancelled || currentUserRef.current?.id !== userId || !persisted) return;
        const loadedBasket = Array.isArray(persisted.basket) ? persisted.basket : [];
        const loadedBudget = Number.isFinite(Number(persisted.monthlyBudget))
          ? Number(persisted.monthlyBudget)
          : 5000;
        const loadedPrefs = {
          ...DEFAULT_USER_PREFERENCES,
          ...(persisted.preferences || {})
        };
        setBasket(loadedBasket);
        setMonthlyBudget(loadedBudget);
        setUserPreferences(loadedPrefs);
        setSavedSubstitutions(Array.isArray(persisted.savedSubstitutions) ? persisted.savedSubstitutions : []);
        setSearchHistory(Array.isArray(persisted.searchHistory) ? persisted.searchHistory : []);
        if (loadedPrefs.preferredCommodity && loadedPrefs.preferredCommodity !== "All") {
          setSelectedCommodity(loadedPrefs.preferredCommodity);
        }
        setHasLoadedUserData(true);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err instanceof AuthApiError && err.status === 401) {
          handleLogout();
          return;
        }
        setBasketError(err?.message || "Unable to load your saved data right now.");
      })
      .finally(() => {
        if (!cancelled) {
          setIsUserDataLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [currentUser?.id, clearLegacyBrowserStorage, handleLogout]);

  const handleUpdatePreferences = useCallback(async (partialPrefs) => {
    if (!currentUserRef.current?.id || !getStoredToken()) return;
    setUserPreferences((prev) => ({ ...prev, ...partialPrefs }));
    try {
      const updated = await updateUserPreferences({ preferences: partialPrefs });
      if (updated?.preferences && currentUserRef.current?.id) {
        setUserPreferences((prev) => ({ ...prev, ...updated.preferences }));
      }
    } catch (err) {
      if (err instanceof AuthApiError && err.status === 401) {
        handleLogout();
      }
    }
  }, [handleLogout]);

  const handleSaveSubstitution = useCallback(async (choice) => {
    if (!currentUserRef.current?.id || !getStoredToken()) return;
    try {
      const updated = await saveUserSubstitutionChoice(choice);
      if (Array.isArray(updated?.savedSubstitutions)) {
        setSavedSubstitutions(updated.savedSubstitutions);
      }
    } catch {
      // Non-blocking history/selection telemetry
    }
  }, []);

  const handleRecordHistory = useCallback(async (entry) => {
    if (!currentUserRef.current?.id || !getStoredToken()) return;
    try {
      const updated = await recordUserHistoryEntry(entry);
      if (Array.isArray(updated?.searchHistory)) {
        setSearchHistory(updated.searchHistory);
      }
    } catch {
      // Non-blocking history logging
    }
  }, []);

  const navigationItems = [
    { name: "Dashboard", icon: <IconDashboard />, slug: "dashboard" },
    { name: "My Food Basket", icon: <IconBasket />, badge: basket.length > 0 ? basket.length : null, slug: "basket" },
    { name: "Price Shock Impact", icon: <IconShock />, slug: "shock" },
    { name: "Food Substitution", icon: <IconSwap />, slug: "substitution" },
    { name: "Price Analytics", icon: <IconChart />, slug: "analytics" }
  ];

  // Option A: Image Selection & Uncropped Preview
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setSelectedImage(file);
    setImagePreviewUrl(URL.createObjectURL(file));
    setPrediction(null);
    setError("");
    setImageError("");
    setInputError("");
    // Clear stale active food so preview and state stay consistent before prediction arrives
    setActiveFood(null);
  };

  const clearImage = () => {
    setSelectedImage(null);
    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
      setImagePreviewUrl(null);
    }
    setPrediction(null);
    setImageError("");
    setActiveFood(null);
  };

  // Option A: Image Prediction via API (ResNet50)
  const identifyFood = async () => {
    if (!selectedImage) {
      setImageError("Please select a food photo first.");
      return;
    }
    if (loading === "image" || isSubmittingImageRef.current) {
      return; // Prevent duplicate concurrent submissions
    }

    isSubmittingImageRef.current = true;
    setLoading("image");
    setImageLoadingText("Identifying Produce with ResNet50...");
    setError("");
    setImageError("");
    setPrediction(null);

    let wakeTimer1 = null;
    let wakeTimer2 = null;

    wakeTimer1 = setTimeout(() => {
      if (isMountedRef.current) {
        setImageLoadingText("Connecting to Vision Cloud (waking up if idle)...");
      }
    }, 4000);

    wakeTimer2 = setTimeout(() => {
      if (isMountedRef.current) {
        setImageLoadingText("Still warming up cloud model... Please hold on...");
      }
    }, 14000);

    try {
      // Optimize upload payload: if image exceeds 800KB or 1024px, downscale before network transmission
      let uploadFile = selectedImage;
      if (selectedImage.size > 800 * 1024 && typeof createImageBitmap === "function") {
        try {
          const imgBitmap = await createImageBitmap(selectedImage);
          const maxDim = 1024;
          let { width, height } = imgBitmap;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
            const offscreenCanvas = document.createElement("canvas");
            offscreenCanvas.width = width;
            offscreenCanvas.height = height;
            const ctx = offscreenCanvas.getContext("2d");
            if (ctx) {
              ctx.drawImage(imgBitmap, 0, 0, width, height);
              const blob = await new Promise((res) => offscreenCanvas.toBlob(res, "image/jpeg", 0.90));
              if (blob && blob.size < selectedImage.size) {
                uploadFile = new File([blob], selectedImage.name.replace(/\.[^/.]+$/, ".jpg"), {
                  type: "image/jpeg",
                  lastModified: Date.now()
                });
              }
            }
          }
        } catch {
          // Graceful fallback to raw selectedImage if client canvas decode fails
          uploadFile = selectedImage;
        }
      }

      const formData = new FormData();
      formData.append("image", uploadFile);

      const response = await fetch(buildApiUrl("/api/images"), {
        method: "POST",
        body: formData
      });

      const responseText = await response.text();
      let data = null;
      try {
        data = JSON.parse(responseText);
      } catch {
        // Upstream returned non-JSON HTML (e.g. cloud host cold-start or gateway error)
      }

      if (!response.ok) {
        let msg = data?.message || data?.error;
        if (!msg || msg.toLowerCase().includes("non-json")) {
          if (response.status === 502 || response.status === 503 || response.status === 504) {
            msg = "The image recognition service is currently waking up on cloud servers (free tier). Please try again in a few moments, or select your food from Option B.";
          } else {
            msg = "Food identification service is currently busy or restarting. Please try again or select your food manually in Option B.";
          }
        }
        throw new Error(msg);
      }

      if (!data) {
        throw new Error("The image recognition service is waking up on cloud servers. Please try again in a moment, or select your food from Option B.");
      }

      if (data.success === false) {
        throw new Error(data.message || data.error || "Food identification failed.");
      }

      setPrediction(data);

      // Only automatically lock into active state if prediction is valid produce and confident (>= 70%)
      const isHighConfidence = data &&
        data.isValidProduce &&
        data.food &&
        data.isConfident !== false &&
        (data.confidence === null || Number(data.confidence) >= 0.70);
      if (isHighConfidence) {
        const formattedFood = data.food.charAt(0).toUpperCase() + data.food.slice(1);
        setActiveFood(formattedFood);
        setSelectedCommodity(formattedFood);
        handleRecordHistory({ feature: "image_scan", query: formattedFood, detail: "Photo recognition" });
      } else {
        // Clear activeFood so stale previous selections are not shown for unknown, low-confidence, or non-food items
        setActiveFood(null);
      }
    } catch (err) {
      let friendlyMessage = err.message || "";
      const lower = friendlyMessage.toLowerCase();
      if (!friendlyMessage || lower.includes("fetch failed") || lower.includes("networkerror") || lower.includes("failed to fetch")) {
        friendlyMessage = "The image recognition service is currently waking up or unreachable. Please try again in a few moments, or select your food from Option B.";
      } else if (lower.includes("non-json")) {
        friendlyMessage = "The image recognition service is restarting on cloud servers. Please wait a moment and try again, or use Option B.";
      }
      if (isMountedRef.current) {
        setImageError(friendlyMessage);
      }
    } finally {
      clearTimeout(wakeTimer1);
      clearTimeout(wakeTimer2);
      isSubmittingImageRef.current = false;
      if (isMountedRef.current) {
        setLoading("");
        setImageLoadingText("");
      }
    }
  };

  // Option B: Manual Food Name Search (Does NOT call ResNet50)
  const handleTypedFoodSearch = (foodOverride) => {
    const query = (typeof foodOverride === "string" ? foodOverride : typedFood).trim();

    if (!query) {
      setInputError("Please enter a food name, e.g., Tomato, Onion, Potato");
      return;
    }

    setInputError("");
    setActiveFood(query);
    setSelectedCommodity(query);
    handleRecordHistory({ feature: "food_lookup", query, detail: "Manual lookup" });
  };

  const clearFoodSearch = () => {
    setTypedFood("");
    setInputError("");
    setActiveFood("");
  };

  // Fetch Substitutions (non-blocking navigation)
  const getSubstitutions = async () => {
    navigateToPage("Food Substitution");
    if (DASHBOARD_SUBS_CACHE.data) {
      setRecommendations(DASHBOARD_SUBS_CACHE.data);
      return;
    }

    setLoading("substitutions");
    setError("");

    try {
      const targetFood = (activeFood || selectedCommodity || "Tomato").trim();
      const targetPref = userPreferences?.substitutionStrategy || "balanced";
      const response = await fetch(
        buildApiUrl(
          `/api/substitutions?food=${encodeURIComponent(targetFood)}&preference=${encodeURIComponent(targetPref)}`
        )
      );

      if (!response.ok) {
        throw new Error("Unable to load food substitutions. Please ensure the backend service is reachable.");
      }

      const data = await response.json();
      const recs = Array.isArray(data.recommendations) ? data.recommendations : [];
      DASHBOARD_SUBS_CACHE.data = recs;
      setRecommendations(recs);
    } catch (err) {
      setError(err.message || "Unable to connect to the backend substitution service.");
    } finally {
      setLoading("");
    }
  };

  // Fetch Mandi Prices (non-blocking navigation)
  const getPrices = async (commodityOverride) => {
    const targetCommodity = commodityOverride || selectedCommodity || "Tomato";
    navigateToPage("Price Analytics");
    const cacheKey = `${targetCommodity}_${selectedState}_${selectedDistrict}`;

    if (DASHBOARD_PRICES_CACHE.has(cacheKey)) {
      setPrices(DASHBOARD_PRICES_CACHE.get(cacheKey));
      return;
    }

    setLoading("prices");
    setError("");

    try {
      let apiPath = `/api/prices?commodity=${encodeURIComponent(targetCommodity)}`;
      if (selectedState.trim()) {
        apiPath += `&state=${encodeURIComponent(selectedState.trim())}`;
      }
      if (selectedDistrict.trim()) {
        apiPath += `&district=${encodeURIComponent(selectedDistrict.trim())}`;
      }

      const response = await fetch(buildApiUrl(apiPath));

      if (!response.ok) {
        throw new Error(`Unable to load market prices for ${targetCommodity}. Check that the backend service is reachable.`);
      }

      const data = await response.json();
      const priceList = Array.isArray(data) ? data : [];
      DASHBOARD_PRICES_CACHE.set(cacheKey, priceList);
      setPrices(priceList);
    } catch (err) {
      setError(err.message || "Unable to connect to the backend price service.");
    } finally {
      setLoading("");
    }
  };

  const inspectCommodityPrices = (commodityName) => {
    setSelectedCommodity(commodityName);
    getPrices(commodityName);
  };

  // Baseline estimate helper for items without live market pricing
  const getEstimatedUnitRate = (name = "", unit = "kg") => {
    const cleanName = (name || "").toLowerCase();
    const cleanUnit = (unit || "kg").toLowerCase();

    if (cleanUnit === "pieces") {
      if (cleanName.includes("egg")) return 8;
      if (cleanName.includes("apple") || cleanName.includes("orange")) return 20;
      if (cleanName.includes("bread") || cleanName.includes("bun")) return 35;
      return 15;
    }
    if (cleanUnit === "g") {
      if (cleanName.includes("spice") || cleanName.includes("tea")) return 0.45;
      return 0.08;
    }
    if (cleanUnit === "ml") {
      return 0.07;
    }
    if (cleanUnit === "litre") {
      if (cleanName.includes("milk")) return 60;
      if (cleanName.includes("oil")) return 145;
      return 50;
    }
    // Default kg
    if (cleanName.includes("rice")) return 65;
    if (cleanName.includes("wheat") || cleanName.includes("atta") || cleanName.includes("flour")) return 42;
    if (cleanName.includes("dal") || cleanName.includes("pulse") || cleanName.includes("lentil")) return 110;
    if (cleanName.includes("potato")) return 28;
    if (cleanName.includes("tomato")) return 35;
    if (cleanName.includes("onion")) return 32;
    if (cleanName.includes("sugar")) return 45;
    if (cleanName.includes("paneer")) return 360;
    return 40;
  };

  const parseMonthlyUsageQty = (item) => {
    if (!item) return 0;
    if (typeof item.monthlyUsage === "number") return item.monthlyUsage;
    if (typeof item.monthlyUsage === "string") {
      const match = item.monthlyUsage.match(/[\d.]+/);
      if (match) {
        const val = parseFloat(match[0]);
        if (Number.isFinite(val) && val > 0) return val;
      }
    }
    return Number(item.quantity || 1) * 3;
  };

  const calculateItemMonthlyCost = (item) => {
    const usage = parseMonthlyUsageQty(item);
    const rate = (item.estimatedPrice && Number.isFinite(Number(item.estimatedPrice)))
      ? Number(item.estimatedPrice)
      : getEstimatedUnitRate(item.name, item.unit);
    return Math.round(usage * rate);
  };

  // Estimated Monthly Cost Sum
  const estimatedMonthlyCost = useMemo(() => {
    return basket.reduce((acc, item) => acc + calculateItemMonthlyCost(item), 0);
  }, [basket]);

  // Remaining Budget Calculation
  const remainingBudget = useMemo(() => {
    return Number(monthlyBudget || 0) - estimatedMonthlyCost;
  }, [monthlyBudget, estimatedMonthlyCost]);

  // Filtered Basket by Search Query
  const filteredBasket = useMemo(() => {
    if (!basketSearch.trim()) return basket;
    const q = basketSearch.toLowerCase();
    return basket.filter(item =>
      item.name.toLowerCase().includes(q) ||
      (item.monthlyUsage && item.monthlyUsage.toLowerCase().includes(q)) ||
      (item.unit && item.unit.toLowerCase().includes(q))
    );
  }, [basket, basketSearch]);

  const basketRef = useRef(basket);
  const monthlyBudgetRef = useRef(monthlyBudget);

  useEffect(() => {
    basketRef.current = basket;
  }, [basket]);

  useEffect(() => {
    monthlyBudgetRef.current = monthlyBudget;
  }, [monthlyBudget]);

  const handleMonthlyBudgetChange = (nextVal) => {
    const sanitized = Math.max(0, Number(nextVal) || 0);
    setMonthlyBudget(sanitized);
    monthlyBudgetRef.current = sanitized;

    if (!currentUserRef.current?.id || !getStoredToken()) return;
    if (budgetSaveTimerRef.current) clearTimeout(budgetSaveTimerRef.current);
    budgetSaveTimerRef.current = setTimeout(() => {
      updateUserPreferences({ monthlyBudget: sanitized }).catch(() => {});
    }, 350);
  };

  const flushMonthlyBudgetSave = () => {
    if (!currentUserRef.current?.id || !getStoredToken()) return;
    if (budgetSaveTimerRef.current) {
      clearTimeout(budgetSaveTimerRef.current);
      budgetSaveTimerRef.current = null;
    }
    updateUserPreferences({ monthlyBudget: monthlyBudgetRef.current }).catch(() => {});
  };

  const persistBasketMutation = async (nextBasket) => {
    setIsSavingBasket(true);
    setBasketError("");
    try {
      const saved = await saveUserBasket({
        basket: nextBasket,
        monthlyBudget: monthlyBudgetRef.current
      });
      const confirmedBasket = Array.isArray(saved?.basket) ? saved.basket : nextBasket;
      basketRef.current = confirmedBasket;
      setBasket(confirmedBasket);
      if (Number.isFinite(Number(saved?.monthlyBudget))) {
        setMonthlyBudget(Number(saved.monthlyBudget));
      }
      setHasLoadedUserData(true);
      return true;
    } catch (err) {
      if (err instanceof AuthApiError && err.status === 401) {
        handleLogout();
        return false;
      }
      setBasketError(err?.message || "Failed to save changes to your basket. Please try again.");
      return false;
    } finally {
      setIsSavingBasket(false);
    }
  };

  // Add or Update Food Item Form Submission (saved persistently in MongoDB)
  const handleSaveFoodItem = async (e) => {
    if (e) e.preventDefault();
    if (isSavingBasket) return;

    const name = foodForm.name.trim();
    const quantity = parseFloat(foodForm.quantity);
    const unit = foodForm.unit || "kg";
    const rawUsage = foodForm.monthlyUsage !== undefined && foodForm.monthlyUsage !== null
      ? String(foodForm.monthlyUsage).trim()
      : "";
    const parsedUsage = parseFloat(rawUsage);

    if (!name) {
      setBasketError("Please enter a food name for your basket.");
      return;
    }
    if (isNaN(quantity) || quantity <= 0) {
      setBasketError("Please enter a valid quantity greater than 0.");
      return;
    }
    if (!rawUsage) {
      setBasketError("Please enter a monthly usage value.");
      return;
    }
    if (isNaN(parsedUsage) || parsedUsage <= 0) {
      setBasketError("Monthly usage must be a positive number greater than 0.");
      return;
    }

    setBasketError("");

    const formattedUsage = `${parsedUsage} ${unit}/month`;
    const baseBasket = Array.isArray(basketRef.current) ? basketRef.current : [];
    let nextBasket;

    if (editingItemId) {
      nextBasket = baseBasket.map(item => {
        if (item.id === editingItemId) {
          const nameChanged = item.name.toLowerCase() !== name.toLowerCase();
          const unitChanged = item.unit !== unit;
          const newPrice = (nameChanged || unitChanged)
            ? getEstimatedUnitRate(name, unit)
            : (item.estimatedPrice || getEstimatedUnitRate(name, unit));

          return {
            ...item,
            name: name.charAt(0).toUpperCase() + name.slice(1),
            quantity,
            unit,
            monthlyUsage: formattedUsage,
            estimatedPrice: newPrice
          };
        }
        return item;
      });
    } else {
      const newItem = {
        id: "food-" + Date.now() + "-" + Math.random().toString(36).substr(2, 4),
        name: name.charAt(0).toUpperCase() + name.slice(1),
        quantity,
        unit,
        monthlyUsage: formattedUsage,
        estimatedPrice: getEstimatedUnitRate(name, unit)
      };
      nextBasket = [newItem, ...baseBasket];
    }

    const ok = await persistBasketMutation(nextBasket);
    if (ok) {
      if (editingItemId) setEditingItemId(null);
      setFoodForm({
        name: "",
        quantity: 1,
        unit: "kg",
        monthlyUsage: ""
      });
    }
  };

  const startEditItem = (item) => {
    setEditingItemId(item.id);
    let numUsage = "";
    if (typeof item.monthlyUsage === "number") {
      numUsage = String(item.monthlyUsage);
    } else if (typeof item.monthlyUsage === "string") {
      const match = item.monthlyUsage.match(/[\d.]+/);
      if (match) numUsage = match[0];
    }
    setFoodForm({
      name: item.name,
      quantity: item.quantity,
      unit: item.unit || "kg",
      monthlyUsage: numUsage
    });
    setBasketError("");
    const formCard = document.getElementById("add-food-form-card");
    if (formCard) formCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const cancelEdit = () => {
    setEditingItemId(null);
    setFoodForm({
      name: "",
      quantity: 1,
      unit: "kg",
      monthlyUsage: ""
    });
    setBasketError("");
  };

  const deleteBasketItem = async (id) => {
    if (isSavingBasket) return;
    const baseBasket = Array.isArray(basketRef.current) ? basketRef.current : [];
    const nextBasket = baseBasket.filter(item => item.id !== id);
    const ok = await persistBasketMutation(nextBasket);
    if (ok && editingItemId === id) {
      cancelEdit();
    }
  };

  const clearBasket = async () => {
    if (isSavingBasket) return;
    setIsSavingBasket(true);
    setBasketError("");
    try {
      await clearUserBasket();
      basketRef.current = [];
      setBasket([]);
      setHasLoadedUserData(true);
      cancelEdit();
    } catch (err) {
      if (err instanceof AuthApiError && err.status === 401) {
        handleLogout();
        return;
      }
      setBasketError(err?.message || "Failed to clear basket. Please try again.");
    } finally {
      setIsSavingBasket(false);
    }
  };

  const addQuickStaple = async (name, quantity = 2, unit = "kg", usageText = "") => {
    if (isSavingBasket) return;
    const baseBasket = Array.isArray(basketRef.current) ? basketRef.current : [];
    const existingIndex = baseBasket.findIndex(item => item.name.toLowerCase() === name.toLowerCase());
    let nextBasket;

    if (existingIndex >= 0) {
      nextBasket = baseBasket.map((item, idx) => {
        if (idx === existingIndex) {
          const nextQty = Number((item.quantity + quantity).toFixed(1));
          return {
            ...item,
            quantity: nextQty,
            monthlyUsage: usageText || `${(nextQty * 3).toFixed(1)} ${item.unit || unit} / month`
          };
        }
        return item;
      });
    } else {
      const newItem = {
        id: "food-" + Date.now() + "-" + Math.random().toString(36).substr(2, 4),
        name,
        quantity,
        unit,
        monthlyUsage: usageText || `${(quantity * 3).toFixed(1)} ${unit} / month`,
        estimatedPrice: getEstimatedUnitRate(name, unit)
      };
      nextBasket = [newItem, ...baseBasket];
    }

    await persistBasketMutation(nextBasket);
  };


  // Price Analytics Summary Stats
  const priceStats = useMemo(() => {
    if (!prices || prices.length === 0) return null;

    const validPrices = prices
      .map(p => Number(p.modalPrice))
      .filter(val => Number.isFinite(val) && val > 0);

    if (validPrices.length === 0) return null;

    const min = Math.min(...validPrices);
    const max = Math.max(...validPrices);
    const avg = validPrices.reduce((acc, curr) => acc + curr, 0) / validPrices.length;
    const latest = validPrices[0];

    return {
      latest,
      min,
      max,
      avg: Math.round(avg),
      count: prices.length
    };
  }, [prices]);

  // Basket Summary Stats
  const basketStats = useMemo(() => {
    if (basket.length === 0) return null;

    const totalItems = basket.length;
    const totalQty = basket.reduce((acc, curr) => acc + Number(curr.quantity || 0), 0);
    const categories = Array.from(new Set(basket.map(i => i.category))).length;

    return {
      totalItems,
      totalQty: totalQty.toFixed(1),
      categories
    };
  }, [basket]);

  // Interactive SVG Line Chart
  const renderPriceChart = () => {
    if (!prices || prices.length < 2) return null;

    const validData = prices
      .filter(p => Number.isFinite(Number(p.modalPrice)))
      .slice(0, 10)
      .reverse();

    if (validData.length < 2) return null;

    const values = validData.map(p => Number(p.modalPrice));
    const minVal = Math.min(...values) * 0.9;
    const maxVal = Math.max(...values) * 1.1 || 100;
    const range = maxVal - minVal || 1;

    const chartWidth = 720;
    const chartHeight = 220;
    const paddingX = 45;
    const paddingY = 30;

    const points = validData.map((d, index) => {
      const x = paddingX + (index / (validData.length - 1)) * (chartWidth - paddingX * 2);
      const y = chartHeight - paddingY - ((Number(d.modalPrice) - minVal) / range) * (chartHeight - paddingY * 2);
      return { x, y, price: d.modalPrice, market: d.market || "Market", date: d.date };
    });

    const pathD = points.reduce((acc, pt, idx) => (
      idx === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`
    ), "");

    const areaD = `${pathD} L ${points[points.length - 1].x} ${chartHeight - paddingY} L ${points[0].x} ${chartHeight - paddingY} Z`;

    return (
      <div className="chart-card">
        <div className="chart-header">
          <div>
            <span className="eyebrow">Price Movement</span>
            <h3 className="chart-title">Market Price Trend ({selectedCommodity})</h3>
            <p className="chart-desc">Historical modal price records across agricultural mandis</p>
          </div>
          <div className="chart-legend">
            <span className="legend-dot" /> Modal Price (₹/Quintal)
          </div>
        </div>

        <div className="svg-chart-container">
          <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="price-svg" preserveAspectRatio="none">
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4ade80" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#4ade80" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            <line x1={paddingX} y1={paddingY} x2={chartWidth - paddingX} y2={paddingY} stroke="rgba(148, 163, 184, 0.12)" strokeDasharray="3 3" />
            <line x1={paddingX} y1={chartHeight / 2} x2={chartWidth - paddingX} y2={chartHeight / 2} stroke="rgba(148, 163, 184, 0.12)" strokeDasharray="3 3" />
            <line x1={paddingX} y1={chartHeight - paddingY} x2={chartWidth - paddingX} y2={chartHeight - paddingY} stroke="rgba(148, 163, 184, 0.2)" />

            <path d={areaD} fill="url(#priceGradient)" />
            <path d={pathD} fill="none" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

            {points.map((pt, i) => (
              <g key={i} className="chart-node">
                <circle cx={pt.x} cy={pt.y} r="5" fill="#111b30" stroke="#4ade80" strokeWidth="2.5" />
                <text x={pt.x} y={pt.y - 10} fill="#f1f5f9" fontSize="11" fontWeight="700" textAnchor="middle">
                  ₹{pt.price}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    );
  };

  // Section 1: Dashboard Page
  const renderDashboard = () => (
    <>
      {/* Hero Section with New Green Farm Background & "Grow With Insights" */}
      <section className="hero-banner">
        <div className="hero-content">
          <div className="hero-badge-tag">
            <span className="badge-pulse" />
            Smart Food & Agriculture
          </div>

          <h1 className="hero-main-heading hero-tri-heading">
            <span className="hero-food-highlight">Your Food.</span>{" "}
            <span className="hero-budget-highlight">Your Budget.</span>{" "}
            <span className="hero-choice-highlight">Your Choice.</span>
          </h1>

          <p className="hero-description">
            Make confident food choices with real-time agricultural market prices,
            smart food substitution, and your personal produce basket.
          </p>

          <div className="hero-actions">
            <button
              className="primary-button hero-cta"
              onClick={() => navigateToPage("My Food Basket")}
            >
              Explore Your Food Basket <IconArrowRight />
            </button>
            <button
              className="secondary-button"
              style={{ borderColor: "rgba(245, 158, 11, 0.35)", color: "#fde047" }}
              onClick={() => navigateToPage("Price Shock Impact")}
            >
              ⚡ Price Shock Impact
            </button>
            <button
              className="secondary-button"
              onClick={() => getPrices("Tomato")}
            >
              View Market Prices
            </button>
          </div>
        </div>

        {/* High-Quality Agricultural Hero Image Showcase */}
        <div className="hero-art-showcase">
          <div className="hero-image-frame">
            <img
              src="/grow_with_insights_showcase.jpg"
              alt="Sustainable terraced crops and freshly harvested vegetables"
              className="hero-image"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/hero_farm.jpg";
              }}
            />
            <div className="hero-image-gradient" />
            <div className="hero-image-tag">
              <span className="tag-dot" />
              <span>GROW WITH INSIGHTS</span>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip — Colored Feature Cards */}
      <div className="metrics-strip">
        <div
          className="metric-item metric-item--mandis"
          onClick={() => getPrices("Tomato")}
          title="View Real-Time Mandi Prices"
        >
          <div className="metric-card-top">
            <span className="metric-label">Market Crops</span>
            <div className="metric-card-icon">
              <IconChart />
            </div>
          </div>
          <strong className="metric-value">Real-Time Mandis</strong>
          <span className="metric-sub">Daily mandi updates for Tomato, Potato, Onion & more →</span>
        </div>

        <div
          className="metric-item metric-item--ai"
          onClick={() => {
            const el = document.getElementById("food-lookup-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          title="Jump to Photo Detection"
        >
          <div className="metric-card-top">
            <span className="metric-label">Photo Detection</span>
            <div className="metric-card-icon">
              <IconCamera />
            </div>
          </div>
          <strong className="metric-value">Fresh Produce AI</strong>
          <span className="metric-sub">Fast identification from uploaded photos →</span>
        </div>

        <div
          className="metric-item metric-item--nutrition"
          onClick={getSubstitutions}
          title="Explore Nutritional Substitutions"
        >
          <div className="metric-card-top">
            <span className="metric-label">Smart Substitutes</span>
            <div className="metric-card-icon">
              <IconSwap />
            </div>
          </div>
          <strong className="metric-value">Nutritional Match</strong>
          <span className="metric-sub">Healthy and budget-friendly alternatives →</span>
        </div>

        <div
          className="metric-item metric-item--shock"
          onClick={() => navigateToPage("Price Shock Impact")}
          title="Simulate price shock impact on your basket"
        >
          <div className="metric-card-top">
            <span className="metric-label">Price Shock Impact</span>
            <div className="metric-card-icon">
              <IconShock />
            </div>
          </div>
          <strong className="metric-value">⚡ Shock Simulator</strong>
          <span className="metric-sub">Simulate inflation on your {basket.length} basket items →</span>
        </div>
      </div>

      {/* Dual Food Input Section: Option A & Option B */}
      <section className="input-section" id="food-lookup-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Food Lookup</span>
            <h2>Identify or Search Food</h2>
            <p>Upload a photo of any vegetable or fruit, or simply type its name to check prices and substitutes.</p>
          </div>
          {activeFood && (
            <div className="active-food-pill">
              <span>Selected:</span>
              <strong>{activeFood}</strong>
            </div>
          )}
        </div>

        <div className="dual-input-grid">
          {/* Option A: Upload Food Image with Complete, Uncropped Preview */}
          <article className="input-card card-option-a">
            <div className="card-topline">
              <span className="option-badge">Option A</span>
              <span className="method-label">Photo Upload</span>
            </div>

            <div className="card-header-block">
              <div className="feature-icon blue-icon">
                <IconCamera />
              </div>
              <div>
                <h3>Upload Food Photo</h3>
                <p>Select a fruit or vegetable photo to identify it automatically.</p>
              </div>
            </div>

            <label className={`image-upload-dropzone ${loading === "image" ? "is-loading" : ""}`}>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={loading === "image"}
                className="file-hidden-input"
              />
              {imagePreviewUrl ? (
                <div className="image-preview-wrapper">
                  <img
                    src={imagePreviewUrl}
                    alt="Uploaded food preview"
                    className="image-preview-img"
                  />
                  {loading === "image" ? (
                    <div className="photo-scanning-overlay">
                      <div className="photo-scanning-beam" />
                      <div className="scanning-spinner" />
                      <span className="scanning-label">Scanning Produce...</span>
                      <span className="scanning-subtext">ResNet50 Vision Model In Memory</span>
                    </div>
                  ) : (
                    <span className="preview-change-overlay">Click to change photo</span>
                  )}
                </div>
              ) : (
                <div className="dropzone-placeholder">
                  <span className="dropzone-icon">📷</span>
                  <strong className="dropzone-text">Click to choose a food photo</strong>
                  <span className="dropzone-hint">Upload any vegetable, fruit, or crop image</span>
                </div>
              )}
            </label>

            {selectedImage && (
              <div className="selected-meta-bar">
                <span className="file-name-text">Selected: {selectedImage.name}</span>
                <button type="button" className="text-link-button" onClick={clearImage} disabled={loading === "image"}>Remove</button>
              </div>
            )}

            <button
              className="primary-button full-width"
              onClick={identifyFood}
              disabled={loading === "image" || isSubmittingImageRef.current || !selectedImage}
            >
              {loading === "image" ? (imageLoadingText || "Identifying Produce with ResNet50...") : "Identify Food"}
              <IconArrowRight />
            </button>

            {imageError && (
              <div className="prediction-result-panel" style={{ borderColor: "rgba(239, 68, 68, 0.45)", background: "rgba(45, 15, 15, 0.72)", marginTop: "12px" }}>
                <div className="prediction-header" style={{ alignItems: "flex-start" }}>
                  <span className="result-check" style={{ background: "rgba(239, 68, 68, 0.2)", borderColor: "rgba(239, 68, 68, 0.5)", color: "#fca5a5", fontSize: "16px", flexShrink: 0 }}>⚠</span>
                  <div style={{ flex: 1 }}>
                    <span className="result-label" style={{ color: "#fca5a5" }}>Identification Notice</span>
                    <strong className="result-food-name" style={{ color: "#fecaca", fontSize: "14px", lineHeight: 1.45, display: "block", marginTop: "4px" }}>
                      {imageError}
                    </strong>
                    <div style={{ display: "flex", gap: "8px", marginTop: "10px", flexWrap: "wrap" }}>
                      <button
                        type="button"
                        className="action-chip"
                        style={{ background: "rgba(34, 197, 94, 0.2)", borderColor: "rgba(74, 222, 128, 0.5)", color: "#4ade80", fontWeight: 600 }}
                        onClick={identifyFood}
                        disabled={loading === "image" || isSubmittingImageRef.current}
                      >
                        🔄 Try Again
                      </button>
                      <button
                        type="button"
                        className="action-chip"
                        style={{ background: "rgba(245, 158, 11, 0.18)", borderColor: "rgba(245, 158, 11, 0.45)", color: "#fde047" }}
                        onClick={() => {
                          const inputEl = document.querySelector(".card-option-b input");
                          if (inputEl) {
                            inputEl.scrollIntoView({ behavior: "smooth", block: "center" });
                            inputEl.focus();
                          }
                        }}
                      >
                        Type Name in Option B →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {prediction && (
              (prediction.status === "not_food" || prediction.rejectionReason === "not_food") ? (
                <div className="prediction-result-panel" style={{ borderColor: "rgba(239, 68, 68, 0.45)", background: "rgba(45, 15, 15, 0.72)" }}>
                  <div className="prediction-header">
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0, flex: 1 }}>
                      <span className="result-check" style={{ background: "rgba(239, 68, 68, 0.2)", borderColor: "rgba(239, 68, 68, 0.5)", color: "#fca5a5", fontSize: "16px", flexShrink: 0 }}>✕</span>
                      <div className="prediction-header-title">
                        <span className="result-label" style={{ color: "#fca5a5" }}>Non-Food Image Detected</span>
                        <strong className="result-food-name" style={{ color: "#fecaca", fontSize: "16px", lineHeight: 1.35 }}>
                          Please upload a fruit or vegetable image
                        </strong>
                      </div>
                    </div>
                    {prediction.inferenceTimeMs && (
                      <span className="detection-speed-badge" title="Image validation speed">
                        ⚡ {Math.round(prediction.inferenceTimeMs)}ms
                      </span>
                    )}
                  </div>
                  <p className="prediction-explanation" style={{ color: "#fecaca" }}>
                    {prediction.message || "Non-Food Image Detected — Please upload a fruit or vegetable image."}
                  </p>
                  <div className="prediction-actions" style={{ marginTop: "14px" }}>
                    <button
                      type="button"
                      className="action-chip"
                      style={{ background: "rgba(245, 158, 11, 0.18)", borderColor: "rgba(245, 158, 11, 0.45)", color: "#fde047", fontWeight: 600 }}
                      onClick={() => {
                        const inputEl = document.querySelector(".card-option-b input");
                        if (inputEl) {
                          inputEl.scrollIntoView({ behavior: "smooth", block: "center" });
                          inputEl.focus();
                        }
                      }}
                    >
                      Type Food Name in Option B Instead →
                    </button>
                  </div>
                </div>
              ) : prediction.isValidProduce === false ? (
                (prediction.rejectionReason === "unknown_produce" || prediction.status === "unknown_produce") ? (
                  <div className="prediction-result-panel" style={{ borderColor: "rgba(16, 185, 129, 0.45)", background: "rgba(10, 30, 22, 0.75)" }}>
                    <div className="prediction-header">
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0, flex: 1 }}>
                        <span className="result-check" style={{ background: "rgba(16, 185, 129, 0.2)", borderColor: "rgba(52, 211, 153, 0.5)", color: "#34d399", fontSize: "16px", flexShrink: 0 }}>🍃</span>
                        <div className="prediction-header-title">
                          <span className="result-label" style={{ color: "#6ee7b7" }}>Produce Status</span>
                          <strong className="result-food-name" style={{ color: "#a7f3d0", fontSize: "17px", lineHeight: 1.35 }}>
                            Unknown Produce
                          </strong>
                        </div>
                      </div>
                      {prediction.inferenceTimeMs && (
                        <span className="detection-speed-badge" title="Vision validation speed">
                          ⚡ {Math.round(prediction.inferenceTimeMs)}ms
                        </span>
                      )}
                    </div>
                    <p className="prediction-explanation" style={{ color: "#cbd5e1" }}>
                      This image appears to contain produce, but it is not in our 36 supported fruit &amp; vegetable catalog or cannot be identified reliably. Please select a supported candidate below or search in Option B:
                    </p>

                    {prediction.topCandidates && prediction.topCandidates.length > 0 && (
                      <div className="prediction-actions" style={{ marginTop: "14px" }}>
                        {prediction.topCandidates.map((cand) => {
                          const capCand = cand.food.charAt(0).toUpperCase() + cand.food.slice(1);
                          return (
                            <button
                              key={cand.food}
                              type="button"
                              className="action-chip"
                              style={{
                                background: "rgba(16, 185, 129, 0.15)",
                                borderColor: "rgba(52, 211, 153, 0.45)",
                                color: "#a7f3d0",
                                fontWeight: 700
                              }}
                              onClick={() => {
                                setActiveFood(capCand);
                                setSelectedCommodity(capCand);
                                setPrediction({
                                  ...prediction,
                                  food: capCand,
                                  confidence: cand.confidence,
                                  isValidProduce: true,
                                  isSupportedProduce: true,
                                  isConfident: true
                                });
                              }}
                            >
                              Select Supported: {capCand}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="prediction-result-panel" style={{ borderColor: "rgba(245, 158, 11, 0.45)", background: "rgba(35, 25, 10, 0.72)" }}>
                    <div className="prediction-header">
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0, flex: 1 }}>
                        <span className="result-check" style={{ background: "rgba(245, 158, 11, 0.2)", borderColor: "rgba(245, 158, 11, 0.5)", color: "#fde047", fontSize: "16px", flexShrink: 0 }}>⚠</span>
                        <div className="prediction-header-title">
                          <span className="result-label" style={{ color: "#fde047" }}>Unidentified Image</span>
                          <strong className="result-food-name" style={{ color: "#fef08a", fontSize: "16px", lineHeight: 1.35 }}>
                            Unable to Identify Produce
                          </strong>
                        </div>
                      </div>
                      {prediction.inferenceTimeMs && (
                        <span className="detection-speed-badge" title="Image validation speed">
                          ⚡ {Math.round(prediction.inferenceTimeMs)}ms
                        </span>
                      )}
                    </div>
                    <p className="prediction-explanation" style={{ color: "#cbd5e1" }}>
                      {prediction.message || "Unable to identify — please upload a clear, focused, well-lit photo of a supported fruit or vegetable, or select your food in Option B."}
                    </p>
                    <div className="prediction-actions" style={{ marginTop: "14px" }}>
                      <button
                        type="button"
                        className="action-chip"
                        style={{ background: "rgba(245, 158, 11, 0.18)", borderColor: "rgba(245, 158, 11, 0.45)", color: "#fde047", fontWeight: 600 }}
                        onClick={() => {
                          const inputEl = document.querySelector(".card-option-b input");
                          if (inputEl) {
                            inputEl.scrollIntoView({ behavior: "smooth", block: "center" });
                            inputEl.focus();
                          }
                        }}
                      >
                        Type Food Name in Option B Instead →
                      </button>
                    </div>
                  </div>
                )
              ) : (prediction.isConfident === false || (Number.isFinite(Number(prediction.confidence)) && Number(prediction.confidence) < 0.70)) ? (
                <div className="prediction-result-panel" style={{ borderColor: "rgba(245, 158, 11, 0.45)", background: "rgba(30, 26, 15, 0.7)" }}>
                  <div className="prediction-header">
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0, flex: 1 }}>
                      <span className="result-check" style={{ background: "rgba(245, 158, 11, 0.2)", color: "#fde047", flexShrink: 0 }}>⚠</span>
                      <div className="prediction-header-title">
                        <span className="result-label" style={{ color: "#fde047" }}>Low Confidence Match</span>
                        <strong className="result-food-name" style={{ color: "#fef08a", fontSize: "16px", lineHeight: 1.35 }}>
                          Food not identified clearly
                        </strong>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
                      <span className="confidence-pill" style={{ background: "rgba(245, 158, 11, 0.16)", borderColor: "rgba(245, 158, 11, 0.4)", color: "#fde047" }}>
                        {Number.isFinite(Number(prediction.confidence))
                          ? `${(Number(prediction.confidence) * 100).toFixed(1)}% Match`
                          : "Uncertain"}
                      </span>
                      {prediction.inferenceTimeMs && (
                        <span className="detection-speed-badge" title="ResNet50 in-memory inference speed">
                          ⚡ {Math.round(prediction.inferenceTimeMs)}ms
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="prediction-explanation" style={{ color: "#cbd5e1" }}>
                    Produce detection confidence {Number.isFinite(Number(prediction.confidence)) ? `(${(Number(prediction.confidence) * 100).toFixed(1)}%) ` : ""}is below our 70% reliability threshold. This image may be a non-food item (such as a document or poster), or an unsupported or unclear fruit or vegetable.
                  </p>

                  <p style={{ margin: "14px 0 8px", fontSize: "12.5px", color: "#94a3b8" }}>
                    If this image is food, confirm the closest match below, or type the name in Option B:
                  </p>

                  <div className="prediction-actions">
                    {prediction.topCandidates && prediction.topCandidates.map((cand) => {
                      const capCand = cand.food.charAt(0).toUpperCase() + cand.food.slice(1);
                      return (
                        <button
                          key={cand.food}
                          type="button"
                          className="action-chip"
                          style={{
                            background: "rgba(245, 158, 11, 0.15)",
                            borderColor: "rgba(245, 158, 11, 0.45)",
                            color: "#fef08a",
                            fontWeight: 600
                          }}
                          onClick={() => {
                            setActiveFood(capCand);
                            setSelectedCommodity(capCand);
                            setPrediction({
                              ...prediction,
                              food: capCand,
                              confidence: cand.confidence,
                              isValidProduce: true,
                              isSupportedProduce: true,
                              isConfident: true
                            });
                          }}
                        >
                          Confirm {capCand} ({Math.round(cand.confidence * 100)}%)
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      className="action-chip"
                      style={{
                        background: "rgba(34, 197, 94, 0.18)",
                        borderColor: "rgba(74, 222, 128, 0.45)",
                        color: "#4ade80",
                        fontWeight: 700
                      }}
                      onClick={() => {
                        const inputEl = document.querySelector(".card-option-b input");
                        if (inputEl) {
                          inputEl.scrollIntoView({ behavior: "smooth", block: "center" });
                          inputEl.focus();
                        }
                      }}
                    >
                      Type Food Name in Option B →
                    </button>
                  </div>
                </div>
              ) : (
                <div className="prediction-result-panel">
                  <div className="prediction-header">
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0, flex: 1 }}>
                      <span className="result-check"><IconSparkles /></span>
                      <div className="prediction-header-title">
                        <span className="result-label">Identified Produce</span>
                        <strong className="result-food-name">
                          {prediction.food ? (prediction.food.charAt(0).toUpperCase() + prediction.food.slice(1)) : "Unknown Produce"}
                        </strong>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
                      <span className="confidence-pill">
                        {Number.isFinite(Number(prediction.confidence))
                          ? `${(Number(prediction.confidence) * 100).toFixed(1)}% Match`
                          : "Identified"}
                      </span>
                      {prediction.inferenceTimeMs && (
                        <span className="detection-speed-badge" title="ResNet50 in-memory inference speed">
                          ⚡ {Math.round(prediction.inferenceTimeMs)}ms
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="prediction-actions">
                    <button
                      className="action-chip"
                      onClick={() => inspectCommodityPrices(prediction.food ? (prediction.food.charAt(0).toUpperCase() + prediction.food.slice(1)) : "Tomato")}
                    >
                      Check {prediction.food ? (prediction.food.charAt(0).toUpperCase() + prediction.food.slice(1)) : "Produce"} Market Prices →
                    </button>
                    <button
                      className="action-chip"
                      onClick={() => {
                        const foodName = prediction.food ? (prediction.food.charAt(0).toUpperCase() + prediction.food.slice(1)) : "Tomato";
                        setActiveFood(foodName);
                        setSelectedCommodity(foodName);
                        navigateToPage("Food Substitution");
                      }}
                    >
                      Find Substitutes for {prediction.food ? (prediction.food.charAt(0).toUpperCase() + prediction.food.slice(1)) : "Produce"} →
                    </button>
                    <button
                      className="action-chip"
                      onClick={() => {
                        const foodName = prediction.food ? (prediction.food.charAt(0).toUpperCase() + prediction.food.slice(1)) : "Tomato";
                        addQuickStaple(foodName, 1, "kg", "");
                        navigateToPage("My Food Basket");
                      }}
                    >
                      + Add to Basket
                    </button>
                    <button
                      className="action-chip"
                      style={{ background: "rgba(245, 158, 11, 0.12)", color: "#fde047", borderColor: "rgba(245, 158, 11, 0.35)", fontWeight: 600 }}
                      onClick={() => {
                        const foodName = prediction.food ? (prediction.food.charAt(0).toUpperCase() + prediction.food.slice(1)) : "Tomato";
                        addQuickStaple(foodName, 1, "kg", "");
                        navigateToPage("Price Shock Impact");
                      }}
                    >
                      ⚡ Price Shock Impact →
                    </button>
                  </div>
                </div>
              )
            )}
          </article>

          {/* Option B: Type Food Name Manually */}
          <article className="input-card card-option-b">
            <div className="card-topline">
              <span className="option-badge">Option B</span>
              <span className="method-label">Type Name</span>
            </div>

            <div className="card-header-block">
              <div className="feature-icon green-icon">
                <IconSearch />
              </div>
              <div>
                <h3>Search by Food Name</h3>
                <p>Type any produce name to check market prices and substitutes directly.</p>
              </div>
            </div>

            <form
              className="manual-input-form"
              onSubmit={(e) => {
                e.preventDefault();
                handleTypedFoodSearch();
              }}
            >
              <div className="search-input-field">
                <input
                  type="text"
                  placeholder="Enter food name, e.g., Tomato, Onion, Potato"
                  value={typedFood}
                  onChange={(e) => {
                    setTypedFood(e.target.value);
                    if (inputError) setInputError("");
                  }}
                  className="commodity-search-input"
                />
                {typedFood && (
                  <button
                    type="button"
                    className="inline-clear-btn"
                    onClick={() => {
                      setTypedFood("");
                      if (inputError) setInputError("");
                    }}
                    title="Clear search input"
                  >
                    ✕
                  </button>
                )}
                <button type="submit" className="primary-button search-action-btn">
                  <IconSearch /> Search
                </button>
              </div>

              {inputError && (
                <div className="input-validation-message" role="alert">
                  ⚠ {inputError}
                </div>
              )}
            </form>

            <div className="quick-suggestions-block">
              <span className="suggestions-label">Popular Commodities:</span>
              <div className="suggestion-chips">
                {["Tomato", "Potato", "Onion", "Apple", "Rice", "Wheat"].map(item => (
                  <button
                    key={item}
                    type="button"
                    className={`suggestion-chip ${activeFood?.toLowerCase() === item.toLowerCase() ? "active" : ""}`}
                    onClick={() => {
                      setTypedFood(item);
                      handleTypedFoodSearch(item);
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {activeFood && (
              <div className="active-selection-box">
                <div className="active-selection-header">
                  <div>
                    <span className="muted-label">Selected Item</span>
                    <strong className="active-selection-title">{activeFood}</strong>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span className="status-pill green-pill">Ready</span>
                    <button
                      type="button"
                      className="clear-selection-btn"
                      onClick={clearFoodSearch}
                      title="Clear selection and search another food"
                    >
                      ✕ Search another food
                    </button>
                  </div>
                </div>

                <div className="active-selection-actions">
                  <button
                    className="action-chip"
                    onClick={() => inspectCommodityPrices(activeFood)}
                  >
                    View Market Prices for {activeFood} →
                  </button>
                  <button
                    className="action-chip"
                    onClick={() => {
                      navigateToPage("Food Substitution");
                    }}
                  >
                    Find Alternatives for {activeFood} →
                  </button>
                  <button
                    className="action-chip"
                    onClick={() => {
                      addQuickStaple(activeFood, 1, "kg", "");
                      navigateToPage("My Food Basket");
                    }}
                  >
                    + Add to Basket
                  </button>
                  <button
                    className="action-chip"
                    style={{ background: "rgba(245, 158, 11, 0.12)", color: "#fde047", borderColor: "rgba(245, 158, 11, 0.35)", fontWeight: 600 }}
                    onClick={() => {
                      addQuickStaple(activeFood, 1, "kg", "");
                      navigateToPage("Price Shock Impact");
                    }}
                  >
                    ⚡ Price Shock Impact →
                  </button>
                </div>
              </div>
            )}

            {!activeFood && prediction && (
              prediction.status === "not_food" ||
              prediction.rejectionReason === "not_food" ||
              prediction.status === "unknown_produce" ||
              prediction.rejectionReason === "unknown_produce" ||
              prediction.status === "uncertain_produce" ||
              prediction.rejectionReason === "uncertain_produce" ||
              prediction.status === "unclear" ||
              prediction.rejectionReason === "unclear" ||
              prediction.isValidProduce === false ||
              prediction.isConfident === false ||
              (Number.isFinite(Number(prediction.confidence)) && Number(prediction.confidence) < 0.70)
            ) && !(
              prediction.isValidProduce === true &&
              prediction.isConfident === true &&
              Number(prediction.confidence) >= 0.70 &&
              prediction.status === "supported_produce"
            ) && (
                (() => {
                  const isNotFood = prediction.status === "not_food" || prediction.rejectionReason === "not_food";
                  const isUnknown = prediction.status === "unknown_produce" || prediction.rejectionReason === "unknown_produce";
                  const isUnclear = prediction.status === "unclear" || prediction.rejectionReason === "unclear";

                  let statusLabel = "Low Confidence Match";
                  let statusBadgeStyle = { background: "rgba(245, 158, 11, 0.2)", borderColor: "rgba(245, 158, 11, 0.5)", color: "#fde047" };
                  let summaryText = "Produce match confidence is below our 70% threshold. Lighting, angles, or complex background may affect identification.";

                  if (isNotFood) {
                    statusLabel = "Non-Food Detected";
                    statusBadgeStyle = { background: "rgba(239, 68, 68, 0.2)", borderColor: "rgba(239, 68, 68, 0.5)", color: "#fca5a5" };
                    summaryText = "The uploaded image appears to be a document, paper, poster, slide, chart, or non-food object.";
                  } else if (isUnknown) {
                    statusLabel = "Unsupported Produce";
                    statusBadgeStyle = { background: "rgba(16, 185, 129, 0.2)", borderColor: "rgba(52, 211, 153, 0.5)", color: "#6ee7b7" };
                    summaryText = "This item appears to be produce, but is not currently recognized in our 36 supported fruit and vegetable catalog.";
                  } else if (isUnclear) {
                    statusLabel = "Unclear Photo";
                    statusBadgeStyle = { background: "rgba(245, 158, 11, 0.2)", borderColor: "rgba(245, 158, 11, 0.5)", color: "#fde047" };
                    summaryText = "The photo is blurry, low-resolution, or dimly lit, making confident produce identification impossible.";
                  } else if (Number.isFinite(Number(prediction.confidence))) {
                    statusLabel = `Low Confidence (${Math.round(prediction.confidence * 100)}%)`;
                  }

                  return (
                    <div className="image-analysis-tips-panel">
                      <div className="analysis-panel-header">
                        <div className="analysis-header-title">
                          <span className="panel-title-icon">🔍</span>
                          <span>Image Analysis &amp; Tips</span>
                        </div>
                        <span className="analysis-status-badge" style={statusBadgeStyle}>
                          {statusLabel}
                        </span>
                      </div>

                      <div className="analysis-summary-box">
                        {summaryText}
                      </div>

                      <div className="analysis-tips-grid">
                        <div className="analysis-tip-item">
                          <span className="tip-bullet-icon">🎯</span>
                          <div className="tip-text-wrap">
                            <strong>Clear Focus</strong>
                            <span>Keep camera steady and produce sharp in frame.</span>
                          </div>
                        </div>
                        <div className="analysis-tip-item">
                          <span className="tip-bullet-icon">☀️</span>
                          <div className="tip-text-wrap">
                            <strong>Good Lighting</strong>
                            <span>Use bright, natural light without heavy shadows.</span>
                          </div>
                        </div>
                        <div className="analysis-tip-item">
                          <span className="tip-bullet-icon">🥦</span>
                          <div className="tip-text-wrap">
                            <strong>One Food Item</strong>
                            <span>Center a single fruit or vegetable per photo.</span>
                          </div>
                        </div>
                        <div className="analysis-tip-item">
                          <span className="tip-bullet-icon">🪵</span>
                          <div className="tip-text-wrap">
                            <strong>Less Clutter</strong>
                            <span>Use a plain surface or background for best accuracy.</span>
                          </div>
                        </div>
                      </div>

                      <div className="analysis-notice-bar">
                        <span className="notice-icon">⚠️</span>
                        <span className="notice-text">
                          Suggested food matches in Option A are possible candidates only, not confirmed identifications.
                        </span>
                      </div>

                      <div className="analysis-option-b-hint">
                        <span className="hint-icon">💡</span>
                        <span className="hint-text">
                          <strong>Manual Entry Tip:</strong> Skip photo upload anytime by typing the commodity name in the search box above.
                        </span>
                      </div>
                    </div>
                  );
                })()
              )}
          </article>
        </div>
      </section>

      {/* User-Friendly Services Cards */}
      <section className="features-showcase">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Explore Features</span>
            <h2>Make Smarter Food Choices</h2>
            <p>Track your food, check market prices, and find cheaper alternatives.</p>
          </div>
        </div>

        <div className="feature-grid">
          <article className="feature-card feature-teal">
            <div className="feature-top">
              <div className="feature-icon teal-icon"><IconBasket /></div>
              <span className="feature-number">01</span>
            </div>
            <span className="feature-category">Food Basket</span>
            <h3>My Food Basket</h3>
            <p>Add food items and manage quantities.</p>
            <div className="feature-note">
              <span>▦</span> {basket.length} items in your basket
            </div>
            <button
              className="feature-button feature-btn-teal"
              onClick={() => navigateToPage("My Food Basket")}
            >
              Open Basket <span>→</span>
            </button>
          </article>

          <article className="feature-card feature-cyan">
            <div className="feature-top">
              <div className="feature-icon cyan-icon"><IconChart /></div>
              <span className="feature-number">02</span>
            </div>
            <span className="feature-category">Market Prices</span>
            <h3>Price Analytics</h3>
            <p>Check food prices across markets.</p>
            <div className="feature-note">
              <span>₹</span> View market price records
            </div>
            <button
              className="feature-button feature-btn-cyan"
              onClick={() => getPrices(activeFood || "Tomato")}
            >
              View Prices <span>→</span>
            </button>
          </article>

          <article className="feature-card feature-purple">
            <div className="feature-top">
              <div className="feature-icon purple-icon"><IconSwap /></div>
              <span className="feature-number">03</span>
            </div>
            <span className="feature-category">Food Alternatives</span>
            <h3>Food Substitution</h3>
            <p>Find affordable foods with similar nutrition.</p>
            <div className="feature-note">
              <span>⇄</span> Compare nutrition and cost
            </div>
            <button
              className="feature-button feature-btn-purple"
              onClick={getSubstitutions}
            >
              Find Alternatives <span>→</span>
            </button>
          </article>
        </div>
      </section>

      {/* Quick Preview of loaded data if present */}
      {prices.length > 0 && (
        <section className="dashboard-data-preview">
          <div className="preview-topline">
            <h3>Recent Mandi Records ({selectedCommodity})</h3>
            <button className="text-link-button" onClick={() => navigateToPage("Price Analytics")}>
              View All in Price Analytics →
            </button>
          </div>
          {renderPrices(true)}
        </section>
      )}


    </>
  );

  // Section 2: My Food Basket Page
  const renderFoodBasket = () => (
    <section className="content-section">
      {/* 1. Page Heading & 2. Subtitle */}
      <div className="section-heading">
        <div>
          <span className="eyebrow">Household Food Management</span>
          <h2>My Food Basket</h2>
          <p>Manage your food items and monthly consumption.</p>
        </div>
        {basket.length > 0 && (
          <div className="basket-header-actions">
            <button
              type="button"
              className="action-chip"
              style={{ background: "rgba(245, 158, 11, 0.15)", color: "#fde047", borderColor: "rgba(245, 158, 11, 0.35)", fontWeight: 700 }}
              onClick={() => navigateToPage("Price Shock Impact")}
              title="Simulate price shock impact on your basket"
            >
              ⚡ Simulate Price Shock
            </button>
            <button
              type="button"
              className="danger-button"
              onClick={clearBasket}
              title="Remove all items from your basket"
            >
              Clear Basket
            </button>
          </div>
        )}
      </div>

      {/* 5. Summary Cards: Total items, Estimated monthly cost, Monthly budget, Remaining budget */}
      <div className="basket-kpi-grid">
        {/* Card 1: Total Food Items */}
        <div className="summary-pill-card kpi-blue">
          <div className="kpi-header">
            <span className="kpi-label">Total Food Items</span>
            <span className="kpi-icon-badge"><IconBasket /></span>
          </div>
          <strong className="kpi-value">{basket.length} {basket.length === 1 ? "Item" : "Items"}</strong>
          <span className="kpi-subtext">Currently tracked in your basket</span>
        </div>

        {/* Card 2: Estimated Monthly Cost */}
        <div className="summary-pill-card kpi-teal">
          <div className="kpi-header">
            <span className="kpi-label">Estimated Monthly Cost</span>
            <span className="estimate-badge" title="Estimated based on average household baseline prices">Est.</span>
          </div>
          <strong className="kpi-value">₹{estimatedMonthlyCost.toLocaleString()}</strong>
          <span className="kpi-subtext">Estimated based on monthly usage</span>
        </div>

        {/* Card 3: Monthly Budget (Editable) */}
        <div className="summary-pill-card kpi-emerald">
          <div className="kpi-header">
            <span className="kpi-label">Monthly Budget</span>
            <span className="kpi-hint-tag">Editable</span>
          </div>
          <div className="budget-input-wrapper">
            <span className="currency-symbol">₹</span>
            <input
              type="number"
              className="budget-number-input"
              value={monthlyBudget}
              onChange={(e) => handleMonthlyBudgetChange(e.target.value)}
              onBlur={flushMonthlyBudgetSave}
              placeholder="5000"
              min="0"
              step="100"
              title="Enter your target monthly budget"
            />
          </div>
          <span className="kpi-subtext">Your target household food budget</span>
        </div>

        {/* Card 4: Remaining Budget */}
        <div className={`summary-pill-card ${remainingBudget >= 0 ? "kpi-green" : "kpi-amber"}`}>
          <div className="kpi-header">
            <span className="kpi-label">Remaining Budget</span>
            <span className={`status-pill ${remainingBudget >= 0 ? "pill-good" : "pill-warn"}`}>
              {remainingBudget >= 0 ? "Under Budget" : "Over Budget"}
            </span>
          </div>
          <strong className={`kpi-value ${remainingBudget >= 0 ? "text-emerald" : "text-amber"}`}>
            ₹{Math.abs(remainingBudget).toLocaleString()}
          </strong>
          <span className="kpi-subtext">
            {remainingBudget >= 0 ? "Remaining from your monthly budget" : "Estimated cost exceeds your budget"}
          </span>
        </div>
      </div>

      {/* Plan Smart Info & Price Impact Banner */}
      <div
        className="basket-plan-banner"
        id="basket-plan-smart-banner"
        role="region"
        aria-label="Plan Smart Info Banner"
      >
        <div className="basket-plan-content">
          <div className="basket-plan-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
              <path d="M16 3H4a2 2 0 0 0-2 2v2" />
              <polyline points="8 14 11 17 16 11" />
            </svg>
          </div>
          <div className="basket-plan-text">
            <strong className="basket-plan-title">Plan Smart. Spend Better.</strong>
            <p className="basket-plan-desc">
              Know your food costs, explore alternatives, and plan your monthly budget with confidence.
            </p>
          </div>
        </div>
        <button
          type="button"
          className="basket-plan-btn"
          id="see-price-impact-btn"
          onClick={() => navigateToPage("Price Shock Impact")}
        >
          See Price Impact →
        </button>
      </div>

      {/* 3. Add Food Form (also serves as Edit form when editing) */}
      <div className="basket-builder-card" id="add-food-form-card">
        <div className="builder-card-header">
          <div>
            <h3 className="builder-title">
              {editingItemId ? "Edit Food Item" : "Add Food to Basket"}
            </h3>
            <p className="builder-subtitle">
              {editingItemId
                ? "Update food name, quantity, unit, and monthly usage details for this food item."
                : "Add your everyday groceries and track how much your household uses each month."}
            </p>
          </div>
          {editingItemId && (
            <button
              type="button"
              className="cancel-edit-btn"
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}
        </div>

        {basketError && (
          <div className="basket-form-error-banner" role="alert" id="basket-form-error-alert">
            <span className="error-icon">⚠️</span>
            <span>{basketError}</span>
          </div>
        )}

        <form className="basket-add-form" onSubmit={handleSaveFoodItem} noValidate>
          <div className="form-fields-grid">
            {/* Field 1: Food name */}
            <div className="form-group flex-2">
              <label htmlFor="food-name-input">
                Food Name <span className="required-star">*</span>
              </label>
              <input
                id="food-name-input"
                type="text"
                placeholder="e.g. Tomato, Rice, Milk, Potato"
                value={foodForm.name}
                onChange={(e) => {
                  setFoodForm(prev => ({ ...prev, name: e.target.value }));
                  if (basketError) setBasketError("");
                }}
                required
              />
            </div>

            {/* Field 2: Quantity */}
            <div className="form-group flex-1">
              <label htmlFor="food-qty-input">
                Quantity <span className="required-star">*</span>
              </label>
              <input
                id="food-qty-input"
                type="number"
                min="0.01"
                step="any"
                placeholder="e.g. 5"
                value={foodForm.quantity}
                onChange={(e) => {
                  setFoodForm(prev => ({ ...prev, quantity: e.target.value }));
                  if (basketError) setBasketError("");
                }}
                required
              />
            </div>

            {/* Field 3: Unit (kg, g, litre, ml, or pieces) */}
            <div className="form-group flex-1">
              <label htmlFor="food-unit-select">
                Unit <span className="required-star">*</span>
              </label>
              <select
                id="food-unit-select"
                value={foodForm.unit}
                onChange={(e) => {
                  setFoodForm(prev => ({ ...prev, unit: e.target.value }));
                  if (basketError) setBasketError("");
                }}
              >
                <option value="kg">kg</option>
                <option value="g">g</option>
                <option value="litre">litre</option>
                <option value="ml">ml</option>
                <option value="pieces">pieces</option>
              </select>
            </div>

            {/* Field 4: Monthly usage */}
            <div className="form-group flex-2">
              <label htmlFor="food-usage-input">
                Monthly Usage <span className="required-star">*</span>
              </label>
              <div className="monthly-usage-input-group">
                <input
                  id="food-usage-input"
                  type="number"
                  min="0.01"
                  step="any"
                  placeholder="e.g. 15"
                  value={foodForm.monthlyUsage}
                  onChange={(e) => {
                    setFoodForm(prev => ({ ...prev, monthlyUsage: e.target.value }));
                    if (basketError) setBasketError("");
                  }}
                  required
                />
                <span className="monthly-unit-badge" id="monthly-unit-display-badge">
                  {foodForm.unit}/month
                </span>
              </div>
              <span className="monthly-usage-preview-text" id="monthly-usage-preview-text">
                Displayed as: <strong className="preview-highlight">{foodForm.monthlyUsage ? `${foodForm.monthlyUsage} ${foodForm.unit}/month` : `— ${foodForm.unit}/month`}</strong>
              </span>
            </div>
          </div>

          {/* Field 5: Action buttons */}
          <div className="form-actions-bar">
            <button
              type="submit"
              className="primary-button add-food-submit-btn"
              id="save-food-btn"
              disabled={isSavingBasket}
            >
              {isSavingBasket
                ? (editingItemId ? "Saving..." : "Adding...")
                : (editingItemId ? "Save Changes" : "+ Add Food")}
            </button>
            {editingItemId && (
              <button
                type="button"
                className="secondary-button cancel-food-btn"
                id="cancel-food-btn"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* 4. Food Items Table with Search, Edit & Delete */}
      <div className="basket-table-card">
        <div className="table-top-bar">
          <div className="table-title-group">
            <h3 className="table-heading">Food Items Table</h3>
            <span className="table-count-badge">
              {filteredBasket.length} {filteredBasket.length === 1 ? "Item" : "Items"}
              {basketSearch.trim() && ` matching "${basketSearch}"`}
            </span>
          </div>

          {/* Search Box */}
          <div className="basket-search-box">
            <span className="search-box-icon">🔍</span>
            <input
              type="text"
              className="basket-search-input"
              placeholder="Search food items..."
              value={basketSearch}
              onChange={(e) => setBasketSearch(e.target.value)}
            />
            {basketSearch && (
              <button
                type="button"
                className="clear-search-button"
                onClick={() => setBasketSearch("")}
                title="Clear search filter"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Loading state while retrieving persisted MongoDB basket, then empty state only if truly empty */}
        {isUserDataLoading && !hasLoadedUserData ? (
          <div className="empty-state" role="status" aria-live="polite">
            <div className="empty-icon"><IconBasket /></div>
            <h3>Loading your saved food basket...</h3>
            <p>Retrieving your personal basket items and budget settings.</p>
          </div>
        ) : basket.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"><IconBasket /></div>
            <h3>Your food basket is currently empty</h3>
            <p>
              Use the form above to add everyday groceries, vegetables, and staples to plan your household consumption and budget.
            </p>
            <div className="starter-staples">
              <span className="starter-label">Quick add starter items:</span>
              <div className="starter-buttons">
                <button
                  type="button"
                  className="starter-btn"
                  onClick={() => addQuickStaple("Tomato", 3, "kg", "12 kg / month")}
                >
                  + 3 kg Tomato
                </button>
                <button
                  type="button"
                  className="starter-btn"
                  onClick={() => addQuickStaple("Potato", 5, "kg", "15 kg / month")}
                >
                  + 5 kg Potato
                </button>
                <button
                  type="button"
                  className="starter-btn"
                  onClick={() => addQuickStaple("Onion", 3, "kg", "10 kg / month")}
                >
                  + 3 kg Onion
                </button>
                <button
                  type="button"
                  className="starter-btn"
                  onClick={() => addQuickStaple("Fresh Milk", 2, "litre", "60 litres / month")}
                >
                  + 2 litre Milk
                </button>
                <button
                  type="button"
                  className="starter-btn"
                  onClick={() => addQuickStaple("Basmati Rice", 10, "kg", "25 kg / month")}
                >
                  + 10 kg Rice
                </button>
              </div>
            </div>
          </div>
        ) : filteredBasket.length === 0 ? (
          <div className="no-search-results">
            <p>No food items found matching <strong>"{basketSearch}"</strong>.</p>
            <button
              type="button"
              className="text-link-button"
              onClick={() => setBasketSearch("")}
            >
              Clear search filter
            </button>
          </div>
        ) : (
          <div className="table-responsive-container">
            <table className="basket-items-table">
              <thead>
                <tr>
                  <th>Food Name</th>
                  <th>Quantity</th>
                  <th>Unit</th>
                  <th>Monthly Usage</th>
                  <th>Estimated Cost <span className="est-tag">(Est.)</span></th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBasket.map((item) => {
                  const itemCost = calculateItemMonthlyCost(item);
                  const isEditingThis = editingItemId === item.id;
                  return (
                    <tr
                      key={item.id}
                      className={isEditingThis ? "row-is-editing" : ""}
                    >
                      {/* Column 1: Food name */}
                      <td className="food-name-cell">
                        <span className="food-circle-badge">
                          {item.name.charAt(0).toUpperCase()}
                        </span>
                        <div className="food-name-details">
                          <strong className="food-item-title">{item.name}</strong>
                          {isEditingThis && (
                            <span className="editing-pill">Currently Editing</span>
                          )}
                        </div>
                      </td>

                      {/* Column 2: Quantity */}
                      <td className="quantity-cell">
                        <span className="quantity-chip">{item.quantity}</span>
                      </td>

                      {/* Column 3: Unit */}
                      <td className="unit-cell">
                        <span className="unit-pill">{item.unit}</span>
                      </td>

                      {/* Column 4: Monthly usage */}
                      <td className="usage-cell">
                        <span className="usage-display">
                          {typeof item.monthlyUsage === "number"
                            ? `${item.monthlyUsage} ${item.unit || "kg"}/month`
                            : (item.monthlyUsage || `${parseMonthlyUsageQty(item)} ${item.unit || "kg"}/month`)}
                        </span>
                      </td>

                      {/* Estimated Cost (clearly labeled as estimate) */}
                      <td className="cost-cell">
                        <span className="cost-amount">₹{itemCost.toLocaleString()}</span>
                        <span className="cost-disclaimer-label">Est.</span>
                      </td>

                      {/* Column 5: Edit and Delete buttons */}
                      <td className="actions-cell text-right">
                        <button
                          type="button"
                          className="table-btn edit-action-btn"
                          onClick={() => startEditItem(item)}
                          title={`Edit ${item.name}`}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="table-btn delete-action-btn"
                          onClick={() => deleteBasketItem(item.id)}
                          title={`Delete ${item.name}`}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Plan Smart Estimate Notice */}
        {basket.length > 0 && (
          <div className="basket-estimate-disclaimer">
            <span className="disclaimer-icon">💡</span>
            <div className="disclaimer-body">
              <strong className="disclaimer-title">Small Changes, Smarter Spending</strong>
              <p className="disclaimer-text">
                Compare your monthly food costs with your budget to see where you can save.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );



  // Section 4: Price Analytics Page
  const renderPrices = (isPreview = false) => (
    <section className={isPreview ? "content-preview-block" : "content-section"}>
      <div className="section-heading">
        <div>
          <span className="eyebrow">Market Mandi Prices</span>
          <h2>Agricultural Price Analytics</h2>
          <p>Explore modal prices and historical records across agricultural mandis.</p>
        </div>
        <div className="heading-actions">
          <button
            className="secondary-button"
            onClick={() => getPrices(selectedCommodity)}
            disabled={loading === "prices"}
          >
            {loading === "prices" ? "Loading..." : "↻ Refresh Prices"}
          </button>
        </div>
      </div>

      {/* Commodity Search & Filter Bar */}
      {!isPreview && (
        <div className="price-search-bar">
          <div className="price-search-field">
            <label>Commodity</label>
            <input
              type="text"
              placeholder="e.g. Tomato, Onion, Potato"
              value={selectedCommodity}
              onChange={(e) => setSelectedCommodity(e.target.value)}
            />
          </div>

          <div className="price-search-field">
            <label>State (Optional)</label>
            <input
              type="text"
              placeholder="e.g. Maharashtra, Punjab"
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
            />
          </div>

          <div className="price-search-field">
            <label>District (Optional)</label>
            <input
              type="text"
              placeholder="e.g. Pune, Nashik"
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
            />
          </div>

          <div className="price-search-btn-wrapper">
            <button
              className="primary-button"
              onClick={() => getPrices(selectedCommodity)}
              disabled={loading === "prices"}
            >
              <IconSearch /> Fetch Prices
            </button>
          </div>
        </div>
      )}

      {/* KPI Stats Strip */}
      {priceStats && !isPreview && (
        <div className="price-kpi-grid">
          <div className="kpi-card">
            <span className="kpi-label">Latest Modal Price</span>
            <strong className="kpi-value text-green">₹{priceStats.latest}</strong>
            <span className="kpi-sub">Per Quintal (Recent Mandi Record)</span>
          </div>

          <div className="kpi-card">
            <span className="kpi-label">Average Price</span>
            <strong className="kpi-value">₹{priceStats.avg}</strong>
            <span className="kpi-sub">Across reporting centers</span>
          </div>

          <div className="kpi-card">
            <span className="kpi-label">Price Range</span>
            <strong className="kpi-value">₹{priceStats.min} – ₹{priceStats.max}</strong>
            <span className="kpi-sub">Min to Max observed</span>
          </div>

          <div className="kpi-card">
            <span className="kpi-label">Reporting Centers</span>
            <strong className="kpi-value">{priceStats.count}</strong>
            <span className="kpi-sub">Mandi price observations</span>
          </div>
        </div>
      )}

      {/* SVG Interactive Line Chart */}
      {!isPreview && renderPriceChart()}

      {/* Mandi Price Records Grid */}
      {prices.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon"><IconChart /></div>
          <h3>No price records available</h3>
          <p>
            Enter a commodity name or click below to request market price records
            from the agricultural database.
          </p>
          <div className="quick-commodity-chips">
            {["Tomato", "Onion", "Potato", "Rice", "Wheat"].map(name => (
              <button
                key={name}
                className="starter-btn"
                onClick={() => {
                  setSelectedCommodity(name);
                  getPrices(name);
                }}
              >
                Fetch {name} Prices
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="data-grid">
          {prices.slice(0, isPreview ? 3 : undefined).map((price, index) => (
            <article className="data-card price-card" key={price._id || index}>
              <div className="card-topline">
                <span className="mini-icon blue-icon">₹</span>
                <span className="status-pill blue-pill">Mandi Record</span>
              </div>

              <div className="price-card-header">
                <h3>{price.commodity || selectedCommodity || "Commodity"}</h3>
                <span className="market-badge">{price.market || "General Market"}</span>
              </div>

              <div className="price-value">
                ₹{price.modalPrice ?? "N/A"}
              </div>
              <p className="muted">Modal price per quintal</p>

              <div className="detail-list">
                <p>
                  <span>State</span>
                  <strong>{price.state || "N/A"}</strong>
                </p>
                <p>
                  <span>District</span>
                  <strong>{price.district || "N/A"}</strong>
                </p>
                <p>
                  <span>Market</span>
                  <strong>{price.market || "N/A"}</strong>
                </p>
                <p>
                  <span>Date Recorded</span>
                  <strong>
                    {price.date && !Number.isNaN(new Date(price.date).getTime())
                      ? new Date(price.date).toLocaleDateString()
                      : "N/A"}
                  </strong>
                </p>
              </div>

              <div className="price-card-footer">
                <button
                  className="action-button-mini full-width"
                  onClick={() => {
                    addQuickStaple(price.commodity || selectedCommodity, 1, "kg", "Produce");
                    navigateToPage("My Food Basket");
                  }}
                >
                  + Add to Food Basket
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* User-Friendly Notice */}
      {!isPreview && (
        <div className="model-transparency-card">
          <div className="transparency-icon">ℹ</div>
          <div>
            <h4>Market Price Information</h4>
            <p>
              Historical market prices are fetched directly from agricultural mandi records.
              AI predictive price forecasting will activate when connected to the prediction service.
            </p>
          </div>
        </div>
      )}
    </section>
  );

  // Mandatory Login Gate: unauthenticated users never reach the dashboard shell
  if (!currentUser) {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="app-shell">
      {/* Sidebar Navigation */}
      <aside ref={sidebarRef} className="sidebar">
        {/* Brand Area: Displays ONLY Original Logo and Agri$wap (No Taglines) */}
        <div className="brand">
          <div className="brand-mark">
            <img
              src="/logo.png"
              alt="Agri$wap logo"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
            <span className="brand-fallback">A</span>
          </div>
          <div className="brand-text">
            <h1 className="brand-title">Agri<span>$wap</span></h1>
          </div>
        </div>

        <div className="sidebar-label">Menu</div>
        <nav className="navigation">
          {navigationItems.map((page) => (
            <button
              key={page.name}
              className={`nav-item nav-item-${page.slug || "item"} ${activePage === page.name ? "active" : ""}`}
              onClick={() => navigateToPage(page.name)}
            >
              <span className="nav-icon">{page.icon}</span>
              <span className="nav-label">{page.name}</span>
              {page.badge && (
                <span className="nav-count-badge">{page.badge}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-divider" />

        {/* Sidebar Info Card */}
        <div className="sidebar-bottom">
          <div className="sidebar-leaf-icon"><IconSparkles /></div>
          <div className="sidebar-mission-titles">
            <span className="sidebar-mission-line1">Better Food.</span>
            <span className="sidebar-mission-line2">Brighter Future.</span>
          </div>
          <p>Smart food swaps to save money and eat better with live farm prices.</p>
          <div className="sidebar-decoration" />
        </div>

        <div className="sidebar-footer">
          <span className="connection-dot" />
          <span>Agri$wap</span>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-area">
        {/* Topbar */}
        <header className="topbar">
          <div className="breadcrumb">
            <span className="breadcrumb-brand">Agri$wap</span> <span>/</span> <strong>{activePage}</strong>
          </div>

          <div className="topbar-right">
            <div className="topbar-brand-cluster">
              <h2 className="topbar-brand-heading">
                <span className="topbar-brand-lead">Agricultural</span>{" "}
                <span className="topbar-brand-accent">Intelligence</span>
              </h2>
              <div className="topbar-avatar-frame" title="Agri$wap Produce">
                <img
                  src="/agri_avatar.jpg"
                  alt="Fresh agricultural produce"
                  className="topbar-avatar-img"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/grow_with_agriculture.jpg";
                  }}
                />
              </div>
            </div>

            {currentUser && (
              <div ref={profileMenuRef} className="topbar-auth-group">
                <span className="topbar-section-divider" aria-hidden="true" />

                <div className="topbar-profile-dock">
                  <div className="topbar-user-badge">
                    <TopbarUserAvatar key={currentUser.avatar || currentUser.email || "user"} user={currentUser} />
                    <div className="topbar-user-info">
                      <span className="topbar-user-name">{currentUser.name}</span>
                      <span className="topbar-demo-tag">
                        {currentUser.authType === "jwt"
                          ? "Authenticated"
                          : currentUser.provider === "google"
                            ? "Google Sign-In"
                            : "Demo Session"}
                      </span>
                    </div>
                  </div>
                  <span className="topbar-profile-divider" aria-hidden="true" />
                  <button
                    type="button"
                    className="topbar-logout-btn"
                    onClick={handleLogout}
                    aria-label="Logout"
                  >
                    <IconLogout />
                    <span>Logout</span>
                  </button>
                </div>

                <button
                  type="button"
                  className={`topbar-profile-trigger${isProfileMenuOpen ? " active" : ""}`}
                  onClick={() => setIsProfileMenuOpen((prev) => !prev)}
                  aria-expanded={isProfileMenuOpen}
                  aria-haspopup="menu"
                  aria-label="Open account menu"
                >
                  <TopbarUserAvatar key={`mobile-${currentUser.avatar || currentUser.email || "user"}`} user={currentUser} />
                  <span className="topbar-profile-trigger-name">{currentUser.name}</span>
                  <IconChevronDown rotated={isProfileMenuOpen} />
                </button>

                {isProfileMenuOpen && (
                  <div className="topbar-profile-menu" role="menu" aria-label="Account menu">
                    <div className="topbar-profile-menu-header">
                      <TopbarUserAvatar key={`menu-${currentUser.avatar || currentUser.email || "user"}`} user={currentUser} />
                      <div className="topbar-profile-menu-identity">
                        <span className="topbar-profile-menu-name">{currentUser.name}</span>
                        {currentUser.email && (
                          <span className="topbar-profile-menu-email">{currentUser.email}</span>
                        )}
                        <span className="topbar-demo-tag">
                          {currentUser.authType === "jwt"
                            ? "Authenticated"
                            : currentUser.provider === "google"
                              ? "Google Sign-In"
                              : "Demo Session"}
                        </span>
                      </div>
                    </div>
                    <div className="topbar-profile-menu-divider" role="separator" />
                    <button
                      type="button"
                      className="topbar-profile-menu-logout"
                      role="menuitem"
                      onClick={handleLogout}
                    >
                      <IconLogout />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </header>

        {/* Global Error Alert */}
        <div ref={pageContentRef} className="page-content">
          {error && (
            <div className="error-message" role="alert">
              <span className="error-icon">!</span>
              <span className="error-text">{error}</span>
              <button
                type="button"
                className="error-dismiss"
                onClick={() => setError("")}
                aria-label="Dismiss error"
              >
                ×
              </button>
            </div>
          )}

          {/* Page Routing - Lazy Mount & Keep-Alive for Instant Navigation */}
          <div
            className="page-view-container"
            style={{ display: activePage === "Dashboard" ? "block" : "none" }}
          >
            {renderDashboard()}
          </div>

          <div
            className="page-view-container"
            style={{ display: activePage === "My Food Basket" ? "block" : "none" }}
          >
            {renderFoodBasket()}
          </div>

          {visitedPages.has("Price Shock Impact") && (
            <div
              className="page-view-container"
              style={{ display: activePage === "Price Shock Impact" ? "block" : "none" }}
            >
              <Suspense fallback={<PageLoadingFallback pageName="Price Shock Impact" />}>
                <PriceShockImpact
                  key={`shock-${currentUser.id}`}
                  basket={basket}
                  monthlyBudget={monthlyBudget}
                  isActive={activePage === "Price Shock Impact"}
                  initialPreferences={userPreferences}
                  onPreferencesChange={handleUpdatePreferences}
                  onNavigate={navigateToPage}
                  onNavigateToSubstitution={handleNavigateToSubstitutionFromShock}
                  onNavigateToPrices={handleNavigateToPricesFromShock}
                />
              </Suspense>
            </div>
          )}

          {visitedPages.has("Food Substitution") && (
            <div
              className="page-view-container"
              style={{ display: activePage === "Food Substitution" ? "block" : "none" }}
            >
              <Suspense fallback={<PageLoadingFallback pageName="Food Substitution" />}>
                <FoodSubstitution
                  key={`sub-${currentUser.id}`}
                  userKey={currentUser.id}
                  initialFood={activeFood || selectedCommodity || userPreferences.preferredCommodity || "Tomato"}
                  initialPreferences={userPreferences}
                  savedSubstitutions={savedSubstitutions}
                  searchHistory={searchHistory}
                  onPreferencesChange={handleUpdatePreferences}
                  onSaveSubstitution={handleSaveSubstitution}
                  onRecordHistory={handleRecordHistory}
                  onAddToBasket={(item) => {
                    addQuickStaple(item.name, item.quantity, item.unit, item.monthlyUsage);
                  }}
                  onNavigateToPrices={(commodityName) => {
                    setSelectedCommodity(commodityName);
                    getPrices(commodityName);
                    navigateToPage("Price Analytics");
                  }}
                  onNavigateToShock={(commodityName) => {
                    if (commodityName) setSelectedCommodity(commodityName);
                    navigateToPage("Price Shock Impact");
                  }}
                />
              </Suspense>
            </div>
          )}

          {visitedPages.has("Price Analytics") && (
            <div
              className="page-view-container"
              style={{ display: activePage === "Price Analytics" ? "block" : "none" }}
            >
              <Suspense fallback={<PageLoadingFallback pageName="Price Analytics" />}>
                <PriceAnalytics
                  key={`prices-${currentUser.id}`}
                  initialCommodity={selectedCommodity || userPreferences.preferredCommodity || "Tomato"}
                  initialPreferences={userPreferences}
                  onPreferencesChange={handleUpdatePreferences}
                  onRecordHistory={handleRecordHistory}
                  onNavigateToShock={(commodityName) => {
                    if (commodityName) setSelectedCommodity(commodityName);
                    navigateToPage("Price Shock Impact");
                  }}
                />
              </Suspense>
            </div>
          )}

          {/* Page Footer */}
          <footer className="page-footer">
            <div className="footer-left">
              <span className="footer-dot" />
              <strong className="footer-brand">Agri<span>$wap</span></strong>
              <span className="footer-divider">|</span>
              <span className="footer-note footer-tagline">Smart Food Choices & Agricultural Insights</span>
            </div>
            <span className="footer-note footer-platform">Agri$wap Platform</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;