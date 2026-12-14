import { useState } from "react";
import { sizedImage } from "../../utils/media.js";

/**
 * Displays a venue image or fallback and reports image failures when requested.
 * @param {object} props Component props.
 * @param {object} [props.media] Image URL and optional alt text.
 * @param {string} props.name Fallback image description.
 * @param {string} [props.className] Additional styling classes.
 * @param {string} [props.imageClass] Classes applied to the image itself.
 * @param {string} [props.loading] Native image loading strategy.
 * @param {boolean} [props.priority] Loads the image first, for the largest photo on the page.
 * @param {number} [props.width=800] Width requested from image hosts that resize.
 * @param {Function} [props.onImageError] Reports a failed image.
 * @param {import('react').ReactNode} [props.fallback] Content shown for missing or failed images.
 * @returns {import('react').ReactNode}
 */
export default function VenueImage({
  media,
  name,
  className = "h-50 rounded-t-lg",
  imageClass = "object-cover",
  loading = "lazy",
  priority = false,
  width = 800,
  onImageError,
  fallback = <span>Image not available</span>,
}) {
  const [failed, setFailed] = useState(false);
  const url = media?.url;
  return (
    <span
      className={`flex items-center justify-center overflow-hidden bg-tint text-small text-muted ${className}`}
    >
      {url && !failed ? (
        <img
          src={sizedImage(url, width)}
          alt={media.alt?.trim() || name}
          loading={priority ? "eager" : loading}
          fetchPriority={priority ? "high" : undefined}
          onError={() => {
            setFailed(true);
            onImageError?.();
          }}
          className={`h-full w-full ${imageClass}`}
        />
      ) : (
        fallback
      )}
    </span>
  );
}
