export type GroupView = {
  /** Server time, so every phone counts down to the same moment. */
  now: number;
  name: string;
  budget: number | null;
  date: string | null;
  me: { name: string; isOwner: boolean; takingPart: boolean; status: "pending" | "approved" };
  /** Owner only. */
  code: string | null;
  members: { id: string; name: string; isMe: boolean; isOwner: boolean }[];
  /** Owner only. */
  requests: { id: string; name: string }[];
  revealAt: number | null;
  /** Owner only: how many gifts are ready, never whose. */
  ready: number | null;
  match: { name: string; wishlist: string | null; giftReady: boolean } | null;
};

export type MyGroup = {
  id: string;
  name: string;
  state: "pending" | "requests" | "waiting" | "box" | "open";
};
