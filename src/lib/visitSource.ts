// The first page of a visit records where the visitor came from.
// The value stays available after the visitor goes to other pages.

export interface VisitSource {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  // The page on another site that linked here.
  // The webchat widget sends it as utm_referrer. If not, the browser referrer applies.
  referrer?: string;
  landing_page?: string;
}

const STORAGE_KEY = "aimt_visit_source";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export function captureVisitSource(): void {
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    const params = new URLSearchParams(window.location.search);
    const source: VisitSource = {};
    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) source[key] = value;
    }

    const externalReferrer =
      document.referrer && new URL(document.referrer).host !== window.location.host
        ? document.referrer
        : "";
    const referrer = params.get("utm_referrer") || externalReferrer;
    if (referrer) source.referrer = referrer;
    source.landing_page = window.location.origin + window.location.pathname;

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(source));
  } catch {
    // Storage is unavailable in private mode. The form still submits without a source.
  }
}

export function getVisitSource(): VisitSource {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}
