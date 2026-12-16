export type YouTubeValidation =
  | { valid: true; normalizedUrl: string }
  | { valid: false; message: string };

const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
const YOUTUBE_HOSTS = new Set(["www.youtube.com", "youtube.com", "m.youtube.com"]);

export function validateYouTubeUrl(value: string): YouTubeValidation {
  const trimmed = value.trim();

  if (!trimmed) {
    return { valid: false, message: "Paste a YouTube video link to get started." };
  }

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : "https://" + trimmed;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return { valid: false, message: "Enter a valid YouTube video link." };
  }

  if (
    (parsed.protocol !== "https:" && parsed.protocol !== "http:") ||
    parsed.username ||
    parsed.password ||
    parsed.port
  ) {
    return { valid: false, message: "Enter a valid YouTube video link." };
  }

  const host = parsed.hostname.toLowerCase();
  let videoId = "";

  if (host === "youtu.be") {
    videoId = parsed.pathname.replace(/^\/+/, "");
  } else if (YOUTUBE_HOSTS.has(host)) {
    if (parsed.pathname !== "/watch") {
      return {
        valid: false,
        message: "Use a standard YouTube watch link or a youtu.be short link.",
      };
    }
    videoId = parsed.searchParams.get("v") ?? "";
  } else {
    return { valid: false, message: "That link is not from YouTube." };
  }

  if (!VIDEO_ID.test(videoId)) {
    return { valid: false, message: "The link must contain a valid 11-character video ID." };
  }

  return { valid: true, normalizedUrl: parsed.toString() };
}
