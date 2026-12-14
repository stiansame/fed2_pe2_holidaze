/**
 * Validates a complete HTTP(S) URL without embedded credentials.
 * @param {string} url Media URL, limited to 300 characters.
 * @returns {boolean}
 */
export function validMediaUrl(url) {
  try {
    const parsed = new URL(url);
    return (
      ["http:", "https:"].includes(parsed.protocol) &&
      !parsed.username &&
      !parsed.password &&
      url.length <= 300
    );
  } catch {
    return false;
  }
}

/**
 * Requests an Unsplash photo at the given width as WebP/AVIF with quality 70.
 * Other hosts and invalid URLs are returned unchanged.
 * @param {string} url Image URL.
 * @param {number} width Wanted width in pixels.
 * @returns {string}
 */
export function sizedImage(url, width) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== "images.unsplash.com") return url;
    parsed.searchParams.set("w", width);
    parsed.searchParams.set("auto", "format");
    parsed.searchParams.set("q", 70);
    return parsed.href;
  } catch {
    return url;
  }
}
