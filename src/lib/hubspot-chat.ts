// Controls the official HubSpot chat widget: never auto-loaded, opened only from "Chat with us" CTAs,
// and removed again on close so the floating launcher never stays on screen.
/** Owner-supplied HubSpot account (Hub) ID; null keeps the existing fallback destination. */
export const HUBSPOT_PORTAL_ID: string | null = "144890835";
const SCRIPT_HOST = "js-eu1.hs-scripts.com";

type Widget = { load: (o?: { widgetOpen?: boolean }) => void; open: () => void; remove: () => void; status: () => { loaded: boolean } };
type Conversations = { widget: Widget; on: (event: string, cb: () => void) => void };
declare global {
  interface Window {
    HubSpotConversations?: Conversations;
    hsConversationsSettings?: { loadImmediately?: boolean };
    hsConversationsOnReady?: Array<() => void>;
  }
}

let scriptAdded = false;
let closeHooked = false;

function withConversations(cb: (c: Conversations) => void) {
  if (window.HubSpotConversations) return cb(window.HubSpotConversations);
  window.hsConversationsOnReady = [...(window.hsConversationsOnReady ?? []), () => cb(window.HubSpotConversations!)];
  if (!scriptAdded && HUBSPOT_PORTAL_ID) {
    scriptAdded = true;
    window.hsConversationsSettings = { loadImmediately: false };
    const s = document.createElement("script");
    s.id = "hs-script-loader"; s.async = true; s.defer = true;
    s.src = `https://${SCRIPT_HOST}/${HUBSPOT_PORTAL_ID}.js`;
    document.body.appendChild(s);
  }
}

export const hubspotChatAvailable = () => HUBSPOT_PORTAL_ID !== null;

export function openHubSpotChat() {
  withConversations(c => {
    document.documentElement.classList.add("hs-chat-open");
    if (!closeHooked) {
      closeHooked = true;
      c.on("widgetClosed", () => { document.documentElement.classList.remove("hs-chat-open"); c.widget.remove(); });
    }
    if (c.widget.status().loaded) c.widget.open();
    else c.widget.load({ widgetOpen: true });
  });
}
