/**
 * Analytics layer (GA4 + Consent Mode v2).
 * Tutto sandbox client-side: lazy-load di gtag, default deny finché il banner cookie accetta.
 */

import { sentryLoaderUrl } from "@/lib/sentry-loader";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    __ga4Loaded?: boolean;
    __trackersLoaded?: boolean;
    posthog?: {
      opt_in_capturing?: () => void;
      opt_out_capturing?: () => void;
    };
  }
}

// Stessa chiave usata da CookieBanner: la scelta dell'utente vive li'.
const CONSENT_STORAGE_KEY = "emeraldress_cookie_consent_v1";

const GA4_ID = (process.env.NEXT_PUBLIC_GA4_ID as string | undefined)?.trim();

// PostHog EU e Sentry: si caricano SOLO dopo il consenso (regola Kreare:
// "PostHog e Sentry in UE, attivati col consenso"). Prima partivano da
// layout.tsx a ogni visita: PostHog restava opt-out ma scriveva comunque il
// cookie ph_*_posthog prima della scelta (prova del consenso dell'11/12/2026).
const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST;
// Host della CDN derivato dalla regione del DSN (vedi sentry-loader.ts). Il
// dominio va tenuto allineato alla script-src in next.config.ts.
const SENTRY_LOADER = sentryLoaderUrl(process.env.NEXT_PUBLIC_SENTRY_DSN);

// Loader ufficiale di PostHog. Niente session recording (GDPR); i pageview
// delle navigazioni SPA arrivano dai defaults 2025 (history change).
function posthogSnippet(key: string, host: string): string {
  return `!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);posthog.init('${key}',{api_host:'${host}',defaults:'2025-05-24',person_profiles:'identified_only',disable_session_recording:true});`;
}

function loadTrackers() {
  if (window.__trackersLoaded) return;
  window.__trackersLoaded = true;

  if (SENTRY_LOADER) {
    const s = document.createElement("script");
    s.src = SENTRY_LOADER;
    s.crossOrigin = "anonymous";
    s.async = true;
    document.head.appendChild(s);
  }

  if (POSTHOG_KEY && POSTHOG_HOST) {
    const p = document.createElement("script");
    p.text = posthogSnippet(POSTHOG_KEY, POSTHOG_HOST);
    document.head.appendChild(p);
  }
}

export function initAnalytics() {
  if (typeof window === "undefined") return;
  if (!GA4_ID) return;
  if (window.__ga4Loaded) return;

  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  document.head.appendChild(s);

  window.gtag?.("config", GA4_ID, {
    anonymize_ip: true,
    send_page_view: true,
  });

  window.__ga4Loaded = true;
}

export function grantAnalyticsConsent() {
  window.gtag?.("consent", "update", { analytics_storage: "granted" });
  initAnalytics();
  loadTrackers();
  // Chi ha rifiutato e poi accetta nella stessa visita ha PostHog in opt-out:
  // senza questa riga il nuovo consenso varrebbe solo per GA4.
  window.posthog?.opt_in_capturing?.();
}

export function denyAnalyticsConsent() {
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  // Il pulsante "Rifiuta" deve fermare TUTTI i tracciatori, non solo GA4.
  window.posthog?.opt_out_capturing?.();
}

/**
 * Riapplica la scelta gia' fatta, a ogni caricamento di pagina.
 *
 * Serve perche' grant/deny venivano chiamate solo al click sul banner: chi
 * aveva gia' accettato in una visita precedente non vedeva piu' il banner e
 * quindi non riattivava niente. Con PostHog e Sentry caricati solo dopo il
 * consenso, senza questo il consenso dato ieri non varrebbe oggi.
 */
export function applyStoredAnalyticsConsent() {
  if (typeof window === "undefined") return;
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    // Storage bloccato (navigazione privata, impostazioni): nel dubbio non
    // si traccia. Il default resta opt-out.
    return;
  }
  if (stored === "accepted") grantAnalyticsConsent();
  else if (stored === "rejected") denyAnalyticsConsent();
}

export function trackEvent(name: string, params: Record<string, string | number | boolean> = {}) {
  try {
    window.gtag?.("event", name, params);
  } catch {
    /* ignore */
  }
}

export function trackPageView(path: string) {
  if (!GA4_ID) return;
  window.gtag?.("event", "page_view", { page_path: path });
}
