/**
 * Resource links from scouting.org, cleaned and de-duplicated. The source
 * pads many hrefs with a trailing space, which older syncs wrote as a space,
 * as "%20" or not at all, so one link was stored up to three times.
 */

export type Resource = {
  title: string;
  url: string;
};

const EDGE_SPACE = /^(?:\s|%20|%C2%A0)+|(?:\s|%20|%C2%A0)+$/gi;

// Group 1 is everything up to the id, group 2 the id's 11 characters.
const YOUTUBE_VIDEO_URL =
  /^(https?:\/\/(?:youtu\.be\/|(?:www\.|m\.)?youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)))([\w-]{11})[^?&#/]*/i;

/**
 * Trims both ends (spaces and encoded spaces), encodes inner spaces, and
 * cuts a YouTube id to its 11 characters. The source has ids with a stray
 * character at the end ("6_jz421duVgd"); YouTube ignores the extra when it
 * opens the page, but its oEmbed API rejects it.
 */
export function normalizeResourceUrl(url: string): string {
  return url
    .replaceAll(EDGE_SPACE, "")
    .replaceAll(/\s/g, "%20")
    .replace(YOUTUBE_VIDEO_URL, "$1$2");
}

/** One key for each target: a YouTube video is the same in every URL form. */
function resourceKey(url: string): string {
  const videoId = url.match(YOUTUBE_VIDEO_URL)?.[2];
  if (videoId === undefined) {
    return url;
  }

  const start = url.match(/[?&#](?:t|start)=([^&#]+)/i)?.[1] ?? "";
  return `youtube:${videoId}:${start}`;
}

/**
 * Normalizes every URL and keeps one resource for each target. A repeat
 * keeps the first one's position and the last one's title and URL, so a
 * fresh link passed after a stored one wins.
 */
export function cleanResources(resources: Resource[]): Resource[] {
  const resourcesByKey = new Map<string, Resource>();
  for (const { title, url } of resources) {
    const normalizedUrl = normalizeResourceUrl(url);
    resourcesByKey.set(resourceKey(normalizedUrl), {
      title,
      url: normalizedUrl,
    });
  }

  return [...resourcesByKey.values()];
}
