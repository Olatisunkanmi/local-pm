import { describe, it, expect } from 'vitest'
import { WORKFLOW_STATUS_KEYS, parseTicketKey } from '../mcp-server/src/ticketRef'

describe('parseTicketKey', () => {
  it('recognises a ticket key and returns it upper-case', () => {
    expect(parseTicketKey('TS-12')).toBe('TS-12')
    expect(parseTicketKey('ts-12')).toBe('TS-12')
    expect(parseTicketKey('  PROJ-7 ')).toBe('PROJ-7')
  })

  it('normalises leading zeros in the counter', () => {
    expect(parseTicketKey('TS-007')).toBe('TS-7')
  })

  it('accepts every prefix length the project schema allows (2-6 letters)', () => {
    expect(parseTicketKey('AB-1')).toBe('AB-1')
    expect(parseTicketKey('ABCDEF-1')).toBe('ABCDEF-1')
  })

  it('treats internal ids and anything else as not-a-key', () => {
    expect(parseTicketKey('6b290c912e293421e58795fa')).toBeNull()
    expect(parseTicketKey('A-1')).toBeNull()
    expect(parseTicketKey('ABCDEFG-1')).toBeNull()
    expect(parseTicketKey('TS-')).toBeNull()
    expect(parseTicketKey('TS12')).toBeNull()
    expect(parseTicketKey('T5-12')).toBeNull()
    expect(parseTicketKey('')).toBeNull()
    expect(parseTicketKey(undefined)).toBeNull()
    expect(parseTicketKey(12)).toBeNull()
  })
})

describe('WORKFLOW_STATUS_KEYS', () => {
  it('lists the five workflow statuses in board order', () => {
    expect([...WORKFLOW_STATUS_KEYS]).toEqual(['todo', 'in_progress', 'in_review', 'blocked', 'done'])
  })
})
