export const META_PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "1395419915853207";

/** Non-empty test code from override or `NEXT_PUBLIC_META_TEST_EVENT_CODE`. */
export function resolveMetaTestEventCode(
  override?: string | null,
): string | undefined {
  const explicit = override?.trim();
  if (explicit) return explicit;
  const fromEnv = process.env.NEXT_PUBLIC_META_TEST_EVENT_CODE?.trim();
  return fromEnv || undefined;
}

/** Meta Test Events code format — safe to embed in inline pixel init. */
export function resolveMetaBrowserTestEventCode(): string | undefined {
  const code = resolveMetaTestEventCode();
  if (!code || !/^TEST[A-Za-z0-9]+$/.test(code)) return undefined;
  return code;
}

export type MetaUserDataInput = {
  email?: string | null;
  phone?: string | null;
  firstName?: string | null;
  lastName?: string | null;
};

export type MetaTrackOptions = {
  eventId?: string;
  eventSourceUrl?: string;
  userData?: MetaUserDataInput;
  customData?: Record<string, unknown>;
  testEventCode?: string;
};

declare global {
  interface Window {
    fbq?: (
      command: string,
      eventName: string,
      customData?: Record<string, unknown>,
      options?: { eventID?: string },
    ) => void;
  }
}

export function createMetaEventId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

/** Meta standard event name — exact PascalCase for deduplication with Events Manager. */
export const META_EVENT_INITIATE_CHECKOUT = "InitiateCheckout" as const;

/** Custom pixel event — once per engaged session (scroll or dwell). */
export const META_EVENT_ENGAGED_VISIT = "EngagedVisit" as const;

const FBQ_POLL_MS = 150;

type FbqCommand = "track" | "trackCustom";

type PendingFbqCall = {
  command: FbqCommand;
  eventName: string;
  customData: Record<string, unknown>;
  eventId: string;
};

const pendingFbqCalls: PendingFbqCall[] = [];
let fbqFlushTimer: number | null = null;

function flushPendingFbqCalls(): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;

  while (pendingFbqCalls.length > 0) {
    const call = pendingFbqCalls.shift()!;
    window.fbq(call.command, call.eventName, call.customData, {
      eventID: call.eventId,
    });
  }

  if (fbqFlushTimer !== null) {
    window.clearInterval(fbqFlushTimer);
    fbqFlushTimer = null;
  }
}

function scheduleFbqFlush(): void {
  if (fbqFlushTimer !== null) return;
  fbqFlushTimer = window.setInterval(flushPendingFbqCalls, FBQ_POLL_MS);
}

function fireBrowserMeta(
  command: FbqCommand,
  eventName: string,
  customData: Record<string, unknown>,
  eventId: string,
): void {
  if (typeof window === "undefined") return;

  if (typeof window.fbq === "function") {
    window.fbq(command, eventName, customData, { eventID: eventId });
    return;
  }

  pendingFbqCalls.push({ command, eventName, customData, eventId });
  scheduleFbqFlush();
}

function sendMetaEventToServer(
  eventName: string,
  eventId: string,
  options: MetaTrackOptions,
  customData: Record<string, unknown>,
): void {
  const eventSourceUrl =
    options.eventSourceUrl ??
    (typeof window !== "undefined" ? window.location.href : undefined);

  const testEventCode = resolveMetaTestEventCode(options.testEventCode);

  const payload: Record<string, unknown> = {
    event_name: eventName,
    event_id: eventId,
    event_source_url: eventSourceUrl,
    user_data: options.userData,
    custom_data: Object.keys(customData).length ? customData : undefined,
  };
  if (testEventCode) {
    payload.test_event_code = testEventCode;
  }

  void fetch("/api/meta", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {
    // CAPI is best-effort; browser pixel already fired in the same handler turn.
  });
}

export function trackMetaEvent(
  eventName: string,
  options: MetaTrackOptions = {},
): string {
  const eventId = options.eventId ?? createMetaEventId();
  const customData = options.customData ?? {};

  fireBrowserMeta("track", eventName, customData, eventId);
  sendMetaEventToServer(eventName, eventId, options, customData);

  return eventId;
}

export function trackMetaCustomEvent(
  eventName: string,
  options: MetaTrackOptions = {},
): string {
  const eventId = options.eventId ?? createMetaEventId();
  const customData = options.customData ?? {};

  fireBrowserMeta("trackCustom", eventName, customData, eventId);
  sendMetaEventToServer(eventName, eventId, options, customData);

  return eventId;
}