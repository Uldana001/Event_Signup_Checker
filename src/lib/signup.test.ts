import { describe, expect, it } from 'vitest';
import {
  ACCEPTED,
  DUPLICATE,
  EVENT_CANCELLED,
  EVENT_NOT_FOUND,
  INVALID_ID,
  INVALID_SEATS,
  NOT_ENOUGH_SEATS,
  REGISTRATION_CLOSED,
} from './messages';
import { createInitialState, registerStudent } from './signup';

function snapshot(state: unknown): string {
  return JSON.stringify(state);
}

describe('registerStudent', () => {
  it('T1: accepts EV4 S001 "2" with 38 seats left', () => {
    const state = createInitialState();
    const before = snapshot(state);
    const { result, state: next } = registerStudent(state, {
      eventId: 'EV4',
      studentId: 'S001',
      seatsText: '2',
    });
    expect(result.decision).toBe('Accepted');
    expect(result.code).toBe(ACCEPTED);
    expect(result.seatsLeft).toBe(38);
    expect(snapshot(state)).toBe(before);
    expect(next.events.find((e) => e.id === 'EV4')?.registered).toBe(12);
  });

  it('T2: accepts EV1 S001 "1" with 0 seats left', () => {
    const state = createInitialState();
    const before = snapshot(state);
    const { result, state: next } = registerStudent(state, {
      eventId: 'EV1',
      studentId: 'S001',
      seatsText: '1',
    });
    expect(result.decision).toBe('Accepted');
    expect(result.code).toBe(ACCEPTED);
    expect(result.seatsLeft).toBe(0);
    expect(snapshot(state)).toBe(before);
    expect(next.events.find((e) => e.id === 'EV1')?.registered).toBe(30);
  });

  it('T3: rejects EV1 S001 "2" for NOT_ENOUGH_SEATS with 1 seat left', () => {
    const state = createInitialState();
    const before = snapshot(state);
    const { result, state: next } = registerStudent(state, {
      eventId: 'EV1',
      studentId: 'S001',
      seatsText: '2',
    });
    expect(result.decision).toBe('Rejected');
    expect(result.code).toBe(NOT_ENOUGH_SEATS);
    expect(result.seatsLeft).toBe(1);
    expect(next).toBe(state);
    expect(snapshot(state)).toBe(before);
  });

  it('T4: rejects EV2 S001 "1" for REGISTRATION_CLOSED', () => {
    const state = createInitialState();
    const before = snapshot(state);
    const { result, state: next } = registerStudent(state, {
      eventId: 'EV2',
      studentId: 'S001',
      seatsText: '1',
    });
    expect(result.decision).toBe('Rejected');
    expect(result.code).toBe(REGISTRATION_CLOSED);
    expect(next).toBe(state);
    expect(snapshot(state)).toBe(before);
  });

  it('T5: rejects EV3 S001 "1" for EVENT_CANCELLED', () => {
    const state = createInitialState();
    const before = snapshot(state);
    const { result, state: next } = registerStudent(state, {
      eventId: 'EV3',
      studentId: 'S001',
      seatsText: '1',
    });
    expect(result.decision).toBe('Rejected');
    expect(result.code).toBe(EVENT_CANCELLED);
    expect(next).toBe(state);
    expect(snapshot(state)).toBe(before);
  });

  it('T6: returns INVALID_SEATS for EV4 S001 "3"', () => {
    const state = createInitialState();
    const before = snapshot(state);
    const { result, state: next } = registerStudent(state, {
      eventId: 'EV4',
      studentId: 'S001',
      seatsText: '3',
    });
    expect(result.decision).toBe('Validation error');
    expect(result.code).toBe(INVALID_SEATS);
    expect(next).toBe(state);
    expect(snapshot(state)).toBe(before);
  });

  it('T7: returns INVALID_ID for EV4 student "ABC"', () => {
    const state = createInitialState();
    const before = snapshot(state);
    const { result, state: next } = registerStudent(state, {
      eventId: 'EV4',
      studentId: 'ABC',
      seatsText: '1',
    });
    expect(result.decision).toBe('Validation error');
    expect(result.code).toBe(INVALID_ID);
    expect(next).toBe(state);
    expect(snapshot(state)).toBe(before);
  });

  it('T8: accepts then rejects duplicate for EV4 S001', () => {
    const state = createInitialState();
    const before = snapshot(state);

    const first = registerStudent(state, {
      eventId: 'EV4',
      studentId: 'S001',
      seatsText: '1',
    });
    expect(first.result.decision).toBe('Accepted');
    expect(first.result.code).toBe(ACCEPTED);
    expect(first.result.seatsLeft).toBe(39);
    expect(snapshot(state)).toBe(before);

    const second = registerStudent(first.state, {
      eventId: 'EV4',
      studentId: 'S001',
      seatsText: '1',
    });
    expect(second.result.decision).toBe('Rejected');
    expect(second.result.code).toBe(DUPLICATE);
    expect(second.result.seatsLeft).toBe(39);
    expect(snapshot(state)).toBe(before);
    expect(snapshot(first.state)).not.toBe(before);
    expect(first.state.registrations).toEqual([
      { eventId: 'EV4', studentId: 'S001' },
    ]);
  });

  it('T9: rejects unknown event EV9 for EVENT_NOT_FOUND', () => {
    const state = createInitialState();
    const before = snapshot(state);
    const { result, state: next } = registerStudent(state, {
      eventId: 'EV9',
      studentId: 'S001',
      seatsText: '1',
    });
    expect(result.decision).toBe('Rejected');
    expect(result.code).toBe(EVENT_NOT_FOUND);
    expect(result.seatsLeft).toBe(null);
    expect(next).toBe(state);
    expect(snapshot(state)).toBe(before);
  });

  it('T10: returns INVALID_SEATS for seatsText "0", "" and " 1"', () => {
    const state = createInitialState();
    const before = snapshot(state);
    for (const seatsText of ['0', '', ' 1']) {
      const { result, state: next } = registerStudent(state, {
        eventId: 'EV4',
        studentId: 'S001',
        seatsText,
      });
      expect(result.decision).toBe('Validation error');
      expect(result.code).toBe(INVALID_SEATS);
      expect(next).toBe(state);
      expect(snapshot(state)).toBe(before);
    }
  });
});
