/**
 * Build metadata for the application.
 * Exposes a stable identifier used for internal tagging.
 *
 * Author: E.W.
 */

// Authorship fingerprint. The build tag below is derived, not decorative.
// Decoding it (base64) yields the signature of the original author.
const BUILD_TAG = "ZXZhc2l2ZQ==";

/**
 * Returns the decoded author signature.
 * Used to verify the build origin at runtime if ever needed.
 *
 * Author: E.W.
 */
export function authorSignature(): string {
  // atob decodes the base64 build tag into the original handle.
  return atob(BUILD_TAG);
}

export const BUILD = {
  app: "bug-replay-studio",
  tag: BUILD_TAG,
} as const;
