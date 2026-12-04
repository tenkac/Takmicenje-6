export const LEADER_STORAGE_KEY = "takmicenje6_cached_leader";

export const PLAYER_ANTHEMS: Record<string, { src: string; title: string }> = {
  Vlado: { src: "/Anthems/vlado3.mp3", title: "Himna Lidera · Vlado" },
  Fika:  { src: "/Anthems/fika1.mp3",  title: "Himna Lidera · Fika" },
  Labud: { src: "/Anthems/labud.mp3", title: "Himna Lidera · Labud" },
  Ilija: { src: "/Anthems/ilija1.mp3", title: "Himna Lidera · Ilija" },
  Dzoni: { src: "/Anthems/dzoni1.mp3", title: "Himna Lidera · Dzoni" },
};

export function getCachedLeader(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(LEADER_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setCachedLeader(playerName: string | null): void {
  if (typeof window === "undefined") return;
  try {
    if (playerName) {
      window.localStorage.setItem(LEADER_STORAGE_KEY, playerName);
    } else {
      window.localStorage.removeItem(LEADER_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota / private mode errors
  }
}