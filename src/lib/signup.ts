import { TODAY_DAY } from './constants';
import {
  ACCEPTED,
  DUPLICATE,
  EVENT_CANCELLED,
  EVENT_NOT_FOUND,
  INVALID_ID,
  INVALID_SEATS,
  MESSAGES,
  NOT_ENOUGH_SEATS,
  REGISTRATION_CLOSED,
} from './messages';
import { validateRequest, type RawRequest } from './validation';

export type Decision = 'Accepted' | 'Rejected' | 'Validation error';

export type Code =
  | typeof ACCEPTED
  | typeof DUPLICATE
  | typeof EVENT_CANCELLED
  | typeof EVENT_NOT_FOUND
  | typeof INVALID_ID
  | typeof INVALID_SEATS
  | typeof NOT_ENOUGH_SEATS
  | typeof REGISTRATION_CLOSED;

export interface Result {
  decision: Decision;
  code: Code;
  message: string;
  seatsLeft: number | null;
}

export interface State {
  events: {
    id: string;
    name: string;
    capacity: number;
    registered: number;
    deadlineDay: number;
    cancelled: boolean;
  }[];
  registrations: { eventId: string; studentId: string }[];
}

export function createInitialState(): State {
  return {
    events: [
      {
        id: 'EV1',
        name: 'Hackathon Night',
        capacity: 30,
        registered: 29,
        deadlineDay: 15,
        cancelled: false,
      },
      {
        id: 'EV2',
        name: 'Career Talk',
        capacity: 100,
        registered: 40,
        deadlineDay: 9,
        cancelled: false,
      },
      {
        id: 'EV3',
        name: 'Board Game Evening',
        capacity: 20,
        registered: 0,
        deadlineDay: 20,
        cancelled: true,
      },
      {
        id: 'EV4',
        name: 'Study Skills Workshop',
        capacity: 50,
        registered: 10,
        deadlineDay: 10,
        cancelled: false,
      },
    ],
    registrations: [],
  };
}

function fail(
  decision: Decision,
  code: Code,
  seatsLeft: number | null
): Result {
  return { decision, code, message: MESSAGES[code], seatsLeft };
}

export function registerStudent(
  state: State,
  raw: RawRequest
): { result: Result; state: State } {
  const failSnapshot = (result: Result): { result: Result; state: State } => ({
    result,
    state,
  });

  // Rules 1-2: input validation.
  const validation = validateRequest(raw);
  if (validation) {
    return failSnapshot({
      decision: 'Validation error',
      code: validation.code,
      message: validation.message,
      seatsLeft: null,
    });
  }

  const seats = Number(raw.seatsText);

  // Rule 3: event exists.
  const event = state.events.find((e) => e.id === raw.eventId);
  if (!event) {
    return failSnapshot(fail('Rejected', EVENT_NOT_FOUND, null));
  }

  const seatsLeft = event.capacity - event.registered;

  // Rule 4: event cancelled.
  if (event.cancelled) {
    return failSnapshot(fail('Rejected', EVENT_CANCELLED, seatsLeft));
  }

  // Rule 5: registration closed.
  if (TODAY_DAY > event.deadlineDay) {
    return failSnapshot(fail('Rejected', REGISTRATION_CLOSED, seatsLeft));
  }

  // Rule 6: duplicate registration.
  const alreadyRegistered = state.registrations.some(
    (r) => r.eventId === raw.eventId && r.studentId === raw.studentId
  );
  if (alreadyRegistered) {
    return failSnapshot(fail('Rejected', DUPLICATE, seatsLeft));
  }

  // Rule 7: enough seats.
  if (seats > seatsLeft) {
    return failSnapshot(fail('Rejected', NOT_ENOUGH_SEATS, seatsLeft));
  }

  // Rule 8: accepted — return a new state, never mutate the input.
  const newState: State = {
    ...state,
    events: state.events.map((e) =>
      e.id === event.id ? { ...e, registered: e.registered + seats } : e
    ),
    registrations: [
      ...state.registrations,
      { eventId: raw.eventId, studentId: raw.studentId },
    ],
  };

  return {
    result: { decision: 'Accepted', code: ACCEPTED, message: MESSAGES[ACCEPTED], seatsLeft: seatsLeft - seats },
    state: newState,
  };
}
