// Ticket references and workflow keys shared by the MCP tool schemas and handlers.

// The workflow keys the tool schemas advertise. The server still validates
// against the statuses stored in the database, so these must exist there.
export const WORKFLOW_STATUS_KEYS = ['todo', 'in_progress', 'in_review', 'blocked', 'done'] as const;

// A human ticket key: the project prefix and the per-project counter, e.g.
// TS-12. The 2-6 letter rule mirrors the prefix validation in
// src/collections/Projects.ts; keep the two in step. Internal ids are 24-char
// hex with no hyphen, so the two never collide.
const TICKET_KEY_PATTERN = /^([A-Za-z]{2,6})-(\d+)$/;

// Returns the canonical (upper-case) key when the value is a ticket key, or
// null when it should be treated as an internal id.
export function parseTicketKey(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const match = TICKET_KEY_PATTERN.exec(value.trim());
  if (!match) return null;
  return `${match[1].toUpperCase()}-${match[2].replace(/^0+(?=\d)/, '')}`;
}
