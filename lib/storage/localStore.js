const RECENT_KEY = "bijoyer-rong-recent-templates";
const FAVORITES_KEY = "bijoyer-rong-favorite-templates";
const STUDIO_DRAFT_KEY = "bijoyer-rong-studio-draft";

export function getRecentTemplateIds() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addRecentTemplateId(id) {
  if (typeof window === "undefined" || !id) return;
  try {
    const current = getRecentTemplateIds().filter((x) => x !== id);
    const updated = [id, ...current].slice(0, 8);
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
  } catch {}
}

export function getFavoriteTemplateIds() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function toggleFavoriteTemplateId(id) {
  if (typeof window === "undefined" || !id) return [];
  try {
    const current = getFavoriteTemplateIds();
    const exists = current.includes(id);
    const updated = exists ? current.filter((x) => x !== id) : [id, ...current];
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export function saveStudioDraft(draft) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STUDIO_DRAFT_KEY, JSON.stringify({ ...draft, savedAt: Date.now() }));
  } catch {}
}

export function loadStudioDraft() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STUDIO_DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearStudioDraft() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STUDIO_DRAFT_KEY);
  } catch {}
}
