import type { PersistedState } from "@/types/guest";

const STORAGE_KEY = "wedding-seat-manager:v1";

export const EMPTY_STATE: PersistedState = {
  version: 1,
  checkIns: {},
};

export function loadState(): PersistedState {
  if (typeof window === "undefined") return EMPTY_STATE;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;

    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "version" in parsed &&
      parsed.version === 1 &&
      "checkIns" in parsed &&
      typeof parsed.checkIns === "object" &&
      parsed.checkIns !== null
    ) {
      return parsed as PersistedState;
    }
  } catch {
    // A corrupted local value must not prevent the app from opening.
  }

  return EMPTY_STATE;
}

export function saveState(state: PersistedState): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function downloadBackup(state: PersistedState): void {
  const payload = {
    exportedAt: new Date().toISOString(),
    app: "Wedding Seat Manager",
    state,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `wedding-checkins-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

export async function readBackup(file: File): Promise<PersistedState> {
  const parsed: unknown = JSON.parse(await file.text());
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !("state" in parsed) ||
    typeof parsed.state !== "object" ||
    parsed.state === null ||
    !("version" in parsed.state) ||
    parsed.state.version !== 1 ||
    !("checkIns" in parsed.state) ||
    typeof parsed.state.checkIns !== "object" ||
    parsed.state.checkIns === null
  ) {
    throw new Error("Ce fichier n'est pas une sauvegarde Wedding Seat Manager valide.");
  }
  return parsed.state as PersistedState;
}
