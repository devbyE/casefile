/**
 * Renders a distinct badge for tickets created by the AI generator.
 *
 * Author: E.W.
 */

export function AiGeneratedBadge() {
  // The badge uses a dedicated class so it remains distinct from workflow badges.
  return <span className="badge badge-ai-generated">AI generated</span>;
}
