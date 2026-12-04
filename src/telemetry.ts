// Real-human-only telemetry client (zero bots, zero owner self-counts, anonymous unique IDs).
export const TELEMETRY_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbziyN7YxZ6kXw0agxBthZmgL2B3jNIw3G7t-53g3BN75_zsDv1lasvPKf90OJ-13h7N_g/exec';

export type TelemetryEventType =
  | 'web_play'
  | 'dl_win_exe'
  | 'dl_mac_dmg'
  | 'dl_android_apk';

const ANON_UID_KEY = 'pts_anon_uid_v1';
const OWNER_FLAG_KEY = 'dr-owner-stats';
const BOT_UA_RE =
  /bot|crawl|spider|slurp|headless|phantom|puppeteer|playwright|selenium|curl|wget|python|go-http|facebookexternalhit|twitterbot|discordbot|slackbot|whatsapp|telegrambot|bingpreview|lighthouse|gtmetrix|ahrefs|semrush|yandex|baidu|duckduckbot|applebot|bytespider/i;

const pageLoadedAt = Date.now();
let humanInteracted = false;
let presenceAttached = false;

export function isLikelyBot(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return true;
  if ((navigator as { webdriver?: boolean }).webdriver === true) return true;
  const ua = navigator.userAgent || '';
  if (!ua || BOT_UA_RE.test(ua)) return true;
  if (!navigator.languages || navigator.languages.length === 0) return true;
  if (typeof screen !== 'undefined' && (screen.width < 200 || screen.height < 200)) return true;
  return false;
}

export function isOwnerBrowser(): boolean {
  try {
    return window.localStorage.getItem(OWNER_FLAG_KEY) === '1';
  } catch {
    return false;
  }
}

export function getOrCreateAnonUid(): string {
  try {
    let uid = window.localStorage.getItem(ANON_UID_KEY) || '';
    if (!/^[a-zA-Z0-9_-]{10,64}$/.test(uid)) {
      const rand =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID().replace(/-/g, '').slice(0, 16)
          : (Math.random().toString(36).slice(2) + Date.now().toString(36)).slice(0, 16);
      uid = 'w_' + rand;
      window.localStorage.setItem(ANON_UID_KEY, uid);
    }
    return uid;
  } catch {
    return 'w_' + Math.random().toString(36).slice(2, 14);
  }
}

export function computeHumanProof(uid: string, ev: string): string {
  const s = `PTS_HUMAN_V1:${uid}:${ev}`;
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

export function initHumanPresenceTracker(): void {
  if (presenceAttached || typeof window === 'undefined') return;
  presenceAttached = true;
  const mark = (ev: Event) => {
    if (ev.isTrusted) humanInteracted = true;
  };
  window.addEventListener('pointermove', mark, { passive: true, once: true });
  window.addEventListener('pointerdown', mark, { passive: true, once: true });
  window.addEventListener('touchstart', mark, { passive: true, once: true });
  window.addEventListener('keydown', mark, { passive: true, once: true });
  window.addEventListener('scroll', mark, { passive: true, once: true });
}

export function trackHumanEvent(
  ev: TelemetryEventType,
  version: string,
  src: 'portal' | 'web' = 'portal',
  triggerEvent?: Event,
): boolean {
  if (isLikelyBot() || isOwnerBrowser()) return false;
  if (triggerEvent && !triggerEvent.isTrusted) return false;
  const dwellMs = Date.now() - pageLoadedAt;
  if (src === 'portal' && dwellMs < 500 && !humanInteracted) return false;

  const uid = getOrCreateAnonUid();
  const cleanVer = version.replace(/^v/i, '');
  const hp = computeHumanProof(uid, ev);
  const payload = JSON.stringify({ ev, uid, ver: cleanVer, src, hp });

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'text/plain;charset=utf-8' });
      if (navigator.sendBeacon(TELEMETRY_ENDPOINT, blob)) return true;
    }
  } catch {
    // fallback to fetch below
  }

  try {
    void fetch(TELEMETRY_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: payload,
    });
    return true;
  } catch {
    return false;
  }
}

export function classifyDownloadEvent(href: string): TelemetryEventType | null {
  const lower = (href || '').toLowerCase();
  if (lower.endsWith('.exe')) return 'dl_win_exe';
  if (lower.endsWith('.dmg')) return 'dl_mac_dmg';
  if (lower.endsWith('.apk')) return 'dl_android_apk';
  return null;
}
