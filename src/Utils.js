export function formatDate(iso, withYear = false) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    ...(withYear && { year: "numeric" }),
    timeZone: "UTC",
  });
}

export const PRIORITY_RANK = { urgent: 0, high: 1, normal: 2, low: 3 };

export const STATUS_LABEL = {
  todo: "To do",
  in_progress: "In progress",
  client_review: "Client review",
  blocked: "Blocked",
  done: "Done",
};

export const PRIORITY_OPTIONS = ["urgent", "high", "normal", "low"];
