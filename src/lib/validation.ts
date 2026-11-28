import { INVALID_ID, INVALID_SEATS, MESSAGES } from './messages';
import { MAX_SEATS_PER_REQUEST } from './constants';

export interface RawRequest {
  eventId: string;
  studentId: string;
  seatsText: string;
}

export type ValidationFailure =
  | { code: typeof INVALID_ID; message: string }
  | { code: typeof INVALID_SEATS; message: string };

// Rule 1: student ID format. Rule 2: seats must be whole number 1..MAX.
export function validateRequest(raw: RawRequest): ValidationFailure | null {
  if (!/^S\d{3}$/.test(raw.studentId)) {
    return { code: INVALID_ID, message: MESSAGES[INVALID_ID] };
  }
  if (!/^\d+$/.test(raw.seatsText)) {
    return { code: INVALID_SEATS, message: MESSAGES[INVALID_SEATS] };
  }
  const seats = Number(raw.seatsText);
  if (seats < 1 || seats > MAX_SEATS_PER_REQUEST) {
    return { code: INVALID_SEATS, message: MESSAGES[INVALID_SEATS] };
  }
  return null;
}
