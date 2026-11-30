import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";

/** Public clock only: no visitor data, secrets, or permissions. */
export const getLaunchServerTime = createServerFn({ method: "GET" }).handler(() => {
  setResponseHeader("Cache-Control", "no-store, max-age=0");
  return Date.now();
});