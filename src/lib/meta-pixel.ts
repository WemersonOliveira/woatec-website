// Browser-only advertising tracking. Never pass a diagnostic answer or contact
// detail to Meta; the conversion payload contains a fixed WOA TEC label only.
export const PIXEL_ID = "2168410580211263";
export const STORAGE_KEY = "woatec-ad-consent-v2";
export type Choice = "accepted" | "rejected";
type MetaFbq = ((...args: unknown[]) => void) & {
  queue?: unknown[][];
  loaded?: boolean;
  version?: string;
  callMethod?: (...args: unknown[]) => void;
};
type MetaWindow = Window & { fbq?: MetaFbq; _fbq?: MetaFbq };

let consent: Choice | null = null;
let pixelInitialized = false;
let lastTrackedPath: string | null = null;
const trackedLeads = new Set<string>();

function fbqClient() {
  return (window as MetaWindow).fbq;
}

export function readAdvertisingConsent(): Choice | null {
  try {
    const choice = window.localStorage.getItem(STORAGE_KEY);
    return choice === "accepted" || choice === "rejected" ? choice : null;
  } catch {
    return null;
  }
}

export function setAdvertisingConsent(choice: Choice | null, persist = false) {
  consent = choice;
  if (persist) {
    try {
      if (choice) window.localStorage.setItem(STORAGE_KEY, choice);
      else window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Choice remains in memory for this visit.
    }
  }
  if (choice !== "accepted") {
    try {
      fbqClient()?.("consent", "revoke");
      for (const name of ["_fbp", "_fbc"]) {
        document.cookie = name + "=; Max-Age=0; path=/; SameSite=Lax";
      }
    } catch {
      // Advertising must never interfere with the website.
    }
    lastTrackedPath = null;
  }
}

function enablePixel() {
  if (consent !== "accepted") return;
  const metaWindow = window as MetaWindow;
  if (!metaWindow.fbq) {
    const fbq: MetaFbq = (...args: unknown[]) => {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue?.push(args);
    };
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    metaWindow.fbq = fbq;
    metaWindow._fbq = fbq;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    script.dataset.woatecPixel = PIXEL_ID;
    document.head.appendChild(script);
  }

  const fbq = fbqClient();
  if (!fbq) return;
  fbq("consent", "grant");
  if (!pixelInitialized) {
    // Disable automatic pixel configuration on this site; track explicitly.
    fbq("set", "autoConfig", false, PIXEL_ID);
    fbq("init", PIXEL_ID);
    pixelInitialized = true;
  }
}

export function trackPageView(path: string) {
  if (consent !== "accepted" || lastTrackedPath === path) return;
  try {
    enablePixel();
    if (!pixelInitialized) return;
    fbqClient()?.("trackSingle", PIXEL_ID, "PageView");
    lastTrackedPath = path;
  } catch {
    // An ad blocker or network problem must not break navigation.
  }
}

export function trackConfirmedDiagnosticLead(
  diagnosticId: string, status: number, ok: unknown,
) {
  if (!diagnosticId || status !== 201 || ok !== true ||
      consent !== "accepted" || trackedLeads.has(diagnosticId)) return false;
  try {
    enablePixel();
    const fbq = fbqClient();
    if (!pixelInitialized || !fbq) return false;
    // The internal diagnostic ID is used only in memory for deduplication.
    fbq("trackSingle", PIXEL_ID, "Lead", {
      content_name: "WOA TEC - Diagnostico Digital e Comercial",
      content_category: "WOA TEC",
    });
    trackedLeads.add(diagnosticId);
    return true;
  } catch {
    // A failed analytics call must not turn a saved diagnostic into an error.
    return false;
  }
}
