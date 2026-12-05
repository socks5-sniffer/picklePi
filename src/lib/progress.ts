import type { LabEntry, UserProgress } from "../types";

type ProjectStatus = UserProgress["projectStatuses"][string];

const UNSAFE_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const STATUS_RANK = new Map<ProjectStatus, number>([
  ["Not Started", 0],
  ["In Progress", 1],
  ["Completed", 2],
]);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export function isValidLabEntry(value: unknown): value is LabEntry {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.projectId === "string" &&
    typeof value.whatWorked === "string" &&
    typeof value.whatDidnt === "string" &&
    typeof value.whatChanged === "string" &&
    typeof value.oneThingLearned === "string" &&
    typeof value.date === "string" &&
    Number.isFinite(Date.parse(value.date))
  );
}

export function isValidProgress(value: unknown): value is UserProgress {
  return (
    isRecord(value) &&
    isRecord(value.projectStatuses) &&
    Object.entries(value.projectStatuses).every(
      ([id, status]) =>
        !UNSAFE_KEYS.has(id) &&
        (status === "Not Started" ||
          status === "In Progress" ||
          status === "Completed"),
    ) &&
    Array.isArray(value.badges) &&
    value.badges.every((badge) => typeof badge === "string") &&
    Array.isArray(value.labNotebook) &&
    value.labNotebook.every(isValidLabEntry)
  );
}

/** Combine saved work without downgrading a completed project or losing a reflection. */
export function mergeProgress(
  local: UserProgress,
  remote: UserProgress,
): UserProgress {
  const mergedStatuses = new Map<string, ProjectStatus>();
  for (const [id, status] of Object.entries(remote.projectStatuses)) {
    if (!UNSAFE_KEYS.has(id)) mergedStatuses.set(id, status);
  }
  for (const [id, status] of Object.entries(local.projectStatuses)) {
    if (UNSAFE_KEYS.has(id)) continue;
    const existing = mergedStatuses.get(id);
    if (
      !existing ||
      (STATUS_RANK.get(status) ?? 0) > (STATUS_RANK.get(existing) ?? 0)
    ) {
      mergedStatuses.set(id, status);
    }
  }
  const projectStatuses = Object.fromEntries(mergedStatuses);
  const entries = new Map(
    [...local.labNotebook, ...remote.labNotebook].map((entry) => [
      entry.id,
      entry,
    ]),
  );
  return {
    projectStatuses,
    badges: [...new Set([...local.badges, ...remote.badges])],
    labNotebook: [...entries.values()].sort(
      (a, b) => Date.parse(a.date) - Date.parse(b.date),
    ),
  };
}
