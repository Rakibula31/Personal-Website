/**
 * The "On repeat" queue. `id` is the Spotify track ID (open.spotify.com/track/<id>);
 * `art` is the album-art hash from i.scdn.co. Order here is the play order.
 */
export type Track = { id: string; title: string; artist: string; album: string; art: string };

export const tracks: Track[] = [
  { id: "63oDfrgZRgZrTJE88GGC5I", title: "Company Pt. 2", artist: "Don Toliver", album: "Life of a DON", art: "72951fef63d89bee5e8224c7" },
  { id: "18PSaTJMLkFNWnW0NWdOAW", title: "Find Your Love", artist: "Drake", album: "Thank Me Later", art: "72babba16ea5e3afe690b4f1" },
  { id: "4whkhyXTrTgHKZzkUvdwoq", title: "My Old Ways", artist: "Tame Impala", album: "Deadbeat", art: "208500450dcd0fd294d7bd3b" },
];

export const trackUrl = (t: Track) => `https://open.spotify.com/track/${t.id}`;
export const trackUri = (t: Track) => `spotify:track:${t.id}`;
export const artUrl = (t: Track, size: "small" | "medium") => `https://i.scdn.co/image/${size === "small" ? "ab67616d00004851" : "ab67616d00001e02"}${t.art}`;
