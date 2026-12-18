/**
 * Subscribe targets for a class feed.
 *
 * iOS, macOS, and desktop hand `webcal:` to the calendar app. Chrome on
 * Android, including an installed standalone PWA, drops a same-window
 * `webcal:` navigation, so Android uses an `intent:` URL whose scheme is
 * still `webcal`. The calendar app subscribes to the feed. If nothing
 * handles that scheme, Chrome opens the Google Calendar subscribe page
 * (`browser_fallback_url`), which is also a subscription.
 */

type FeedLocation = {
  protocol: string;
  host: string;
};

function feedPath(slug: string): string {
  return `/api/calendar/${encodeURIComponent(slug)}`;
}

export function isAndroidUserAgent(userAgent: string): boolean {
  return /Android/i.test(userAgent);
}

export function calendarFeedUrl(location: FeedLocation, slug: string): string {
  const protocol = location.protocol === "http:" ? "http:" : "https:";
  return `${protocol}//${location.host}${feedPath(slug)}`;
}

export function webcalFeedUrl(location: FeedLocation, slug: string): string {
  return calendarFeedUrl(location, slug)
    .replace(/^https:/i, "webcal:")
    .replace(/^http:/i, "webcal:");
}

export function googleCalendarSubscribeUrl(webcalUrl: string): string {
  return `https://calendar.google.com/calendar/render?cid=${encodeURIComponent(webcalUrl)}`;
}

export function androidWebcalIntentUrl(webcalUrl: string): string {
  const withoutScheme = webcalUrl.replace(/^webcal:\/\//i, "");
  const fallback = encodeURIComponent(googleCalendarSubscribeUrl(webcalUrl));
  return `intent://${withoutScheme}#Intent;scheme=webcal;action=android.intent.action.VIEW;S.browser_fallback_url=${fallback};end`;
}

export function subscribeHref(
  location: FeedLocation,
  userAgent: string,
  slug: string,
): string {
  const webcalUrl = webcalFeedUrl(location, slug);
  if (isAndroidUserAgent(userAgent)) return androidWebcalIntentUrl(webcalUrl);
  return webcalUrl;
}
