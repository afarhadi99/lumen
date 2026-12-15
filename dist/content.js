// Lumen catalog: plans, credit packs, feature flags, tracks, featured collection.
export const plans = [{"id":"free","label":"Free","cents":0,"features":["Snaps and stories","Chat","Map"]},{"id":"plus","label":"Lumen+","cents":900,"features":["Replay snaps","Custom filters","Badge"]},{"id":"studio","label":"Creator","cents":1900,"features":["Spotlight tools","Analytics","HD stories"]}];

export const creditPacks = [{"id":"credits25","credits":25,"cents":300},{"id":"credits100","credits":100,"cents":900},{"id":"credits250","credits":250,"cents":1900}];

export const features = [{"id":"offlineMode","name":"Offline library","description":"Save content for offline access.","plan":"plus"},{"id":"highResolution","name":"High-resolution uploads","description":"Publish media up to 1,800 pixels on the longest edge.","plan":"studio"}];

const T = [
  { id: 'afterglow', title: "Flash", artist: "Strobe", album: "After Dark", length: 52, credits: 0, artwork: 'dawn' },
  { id: 'night-transit', title: "Ghost Mode", artist: "NyxAudio", album: "After Dark", length: 55, credits: 0, artwork: 'night' },
  { id: 'glass-horizon', title: "Streak", artist: "Neon Palm", album: "Sunrise", length: 57, credits: 0, artwork: 'ridge' },
  { id: 't04', title: "Flash (Slowed)", artist: "Strobe", album: "After Dark", length: 48, credits: 0, artwork: 'lake' },
  { id: 't05', title: "Ghost Mode (Live)", artist: "NyxAudio", album: "After Dark", length: 50, credits: 0, artwork: 'shore' },
  { id: 't06', title: "Streak (Remix)", artist: "Neon Palm", album: "Sunrise", length: 46, credits: 0, artwork: 'banner' },
  { id: 't07', title: 'After Hours', artist: "Strobe", album: "After Dark", length: 53, credits: 0, artwork: 'dawn' },
  { id: 't08', title: 'Late Nights', artist: "NyxAudio", album: "After Dark", length: 49, credits: 0, artwork: 'night' },
  { id: 't09', title: 'Daydream', artist: "Neon Palm", album: "Sunrise", length: 51, credits: 0, artwork: 'ridge' },
  { id: 't10', title: 'Slow Motion', artist: "Strobe", album: "After Dark", length: 47, credits: 0, artwork: 'lake' },
  { id: 'p1', title: "Ghost Mode — Extended", artist: "NyxAudio", album: "After Dark", length: 62, credits: 10, artwork: 'shore' },
  { id: 'p2', title: "Streak — Deluxe Mix", artist: "Neon Palm", album: "Sunrise", length: 58, credits: 10, artwork: 'ridge' }
];

export const tracks = T;

export const videos = null;

export const collection = [
  { id: 'lake', title: "last night", place: "Our Story", alt: "Neon lights on a night out" },
  { id: 'shore', title: "city bokeh", place: "Our Story", alt: "City lights out of focus" },
  { id: 'ridge', title: "golden glow", place: "Our Story", alt: "A silhouette in neon light" }
];

export function eligible(plan, minimum) {
  const rank = plans.findIndex(item => item.id === plan);
  const required = plans.findIndex(item => item.id === minimum);
  return rank !== -1 && required !== -1 && rank >= required;
}

export function canPlay(account, track) {
  return track.credits === 0 || eligible(account?.plan, 'plus') || Boolean(account?.unlocked?.includes(track.id));
}
