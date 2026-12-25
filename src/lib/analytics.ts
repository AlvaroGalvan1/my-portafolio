import type { PostHog } from "posthog-js";
import { SITE_URL } from "@/content/site";

// Usage numbers, sent to PostHog. This is the only file that knows PostHog
// exists: components call `track()`, so changing provider touches one file.
//
// Every event and the properties it carries is in this type. A mistyped
// event name would not fail anywhere, it would just never show up in the
// numbers; here it is a build error instead. Hunter reads these same names
// (web/lib/portfolio/ in that repo), so renaming one means changing it there.
export type AnalyticsEvents = {
  wall_section_opened: { section: string };
  agent_opened: { agent: string };
  cv_opened: Record<string, never>;
  email_clicked: Record<string, never>;
  outbound_clicked: { to: string };
  contact_submitted: Record<string, never>;
};

// The PostHog project's token. Public by design: it can only send events and
// ends up in the page anyway, so it is here and not in a setting somebody
// has to remember. It is used on the live domain alone (SITE_URL), which
// keeps local work and preview deploys out of the numbers.
const LIVE_TOKEN = "phc_wdvJ6ZQ64bbmatVtaAjcJHVXeVRQ7FMon5mPWiDoEcw5";
// Only to try it on a local build: a token and a stand-in server.
const TEST_TOKEN = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

let client: Promise<PostHog | null> = Promise.resolve(null);

// Open any page once with ?me=1 and this browser is not counted again
// (?me=0 undoes it). At a few visits a day, the owner's own would drown the rest.
const MINE = "analytics-skip";
function isOwner(): boolean {
  try {
    const me = new URLSearchParams(window.location.search).get("me");
    if (me === "1") localStorage.setItem(MINE, "1");
    if (me === "0") localStorage.removeItem(MINE);
    return localStorage.getItem(MINE) === "1";
  } catch {
    return false; // storage is blocked
  }
}

export function startAnalytics(): void {
  const live = window.location.hostname === new URL(SITE_URL).hostname;
  const token = TEST_TOKEN || (live ? LIVE_TOKEN : undefined);
  if (isOwner() || !token) return;
  // Loaded on its own, after the page: the first paint never waits for it.
  // Events fired meanwhile queue on the promise.
  client = import("posthog-js")
    .then(({ default: posthog }) => {
      posthog.init(token, {
        api_host: HOST,
        defaults: "2026-08-30",
        // Nothing is stored on the visitor's device, so no cookie banner.
        // The price: no countries, and a visitor is new again each day.
        // PostHog drops these events unless the project has Settings → Web
        // analytics → "Enable cookieless tracking" on.
        cookieless_mode: "always",
        person_profiles: "never",
        // Only the events named above, plus page views.
        autocapture: false,
        capture_pageleave: false,
        capture_performance: false,
        capture_heatmaps: false,
        capture_dead_clicks: false,
        capture_exceptions: false,
        disable_session_recording: true,
        disable_surveys: true,
        advanced_disable_flags: true,
        // Marks every event as this site's, page views too, so the numbers
        // can be told apart from another site's in the same project.
        before_send: (event) => {
          if (event) event.properties = { ...event.properties, site: "portfolio" };
          return event;
        },
      });
      return posthog;
    })
    .catch(() => null); // an ad blocker, usually: the site works the same
}

export function track<E extends keyof AnalyticsEvents>(
  event: E,
  ...[properties]: AnalyticsEvents[E] extends Record<string, never> ? [] : [AnalyticsEvents[E]]
): void {
  void client.then((posthog) => posthog?.capture(event, properties));
}

// One listener for every link on the site, instead of an onClick on each:
// clicks bubble up to the document, so a link added next year is counted
// with no extra code, and server components stay server components.
export function trackLinks(): void {
  const onClick = (event: MouseEvent) => {
    // auxclick also fires for the right button; only the middle one opens a tab.
    if (event.type === "auxclick" && event.button !== 1) return;
    const link = event.target instanceof Element ? event.target.closest("a") : null;
    if (!link?.href) return;
    const url = new URL(link.href);
    if (url.protocol === "mailto:") track("email_clicked");
    else if (url.origin === window.location.origin) {
      if (url.pathname === "/cv.pdf") track("cv_opened");
    } else if (url.protocol === "https:" || url.protocol === "http:") {
      // Host and path only: a query string can carry anything.
      track("outbound_clicked", { to: `${url.host}${url.pathname}`.replace(/\/$/, "") });
    }
  };
  // The capture phase, because some Wall pieces stop their clicks from bubbling.
  document.addEventListener("click", onClick, { capture: true });
  document.addEventListener("auxclick", onClick, { capture: true });
}
