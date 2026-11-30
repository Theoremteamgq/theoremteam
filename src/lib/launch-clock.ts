export const LAUNCH_TIMESTAMP = Date.parse("2026-12-01T00:00:00+01:00");

export function isBeforeLaunch(serverTime: number) {
  return serverTime < LAUNCH_TIMESTAMP;
}

export function launchRemaining(serverTime: number) {
  const seconds = Math.max(0, Math.ceil((LAUNCH_TIMESTAMP - serverTime) / 1000));
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor(seconds / 3600) % 24,
    minutes: Math.floor(seconds / 60) % 60,
    seconds: seconds % 60,
  };
}

/** Only elapsed monotonic time is added; the visitor's wall clock is never read. */
export function anchoredServerTime(serverTime: number, anchor: number, elapsed: number) {
  return serverTime + Math.max(0, elapsed - anchor);
}