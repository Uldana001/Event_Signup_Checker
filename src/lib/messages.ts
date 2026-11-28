export const ACCEPTED = 'ACCEPTED' as const;
export const INVALID_ID = 'INVALID_ID' as const;
export const INVALID_SEATS = 'INVALID_SEATS' as const;
export const EVENT_NOT_FOUND = 'EVENT_NOT_FOUND' as const;
export const EVENT_CANCELLED = 'EVENT_CANCELLED' as const;
export const REGISTRATION_CLOSED = 'REGISTRATION_CLOSED' as const;
export const DUPLICATE = 'DUPLICATE' as const;
export const NOT_ENOUGH_SEATS = 'NOT_ENOUGH_SEATS' as const;

export const MESSAGES = {
  [ACCEPTED]: 'Registration accepted.',
  [INVALID_ID]: 'Student ID must be S followed by three digits.',
  [INVALID_SEATS]: 'Seats must be a whole number from 1 to 2.',
  [EVENT_NOT_FOUND]: 'Event not found.',
  [EVENT_CANCELLED]: 'This event is cancelled.',
  [REGISTRATION_CLOSED]: 'Registration for this event is closed.',
  [DUPLICATE]: 'This student is already registered for this event.',
  [NOT_ENOUGH_SEATS]: 'Not enough seats left for this request.',
} as const;
