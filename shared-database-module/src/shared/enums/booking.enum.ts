/* eslint-disable */
export enum CancelRequestBy {
  AGENT = 1,
  CUSTOMER = 2,
  SYSTEM_BOOKING = 3,
  AGENT_MANUAL = 4,
}

export enum CancelRequestStatus {
  PENDING = 0,
  CANCELLED = 1,
  REFUNDED = 2,
}

export enum BookingStatus {
  SuccessfullyBooked = 'SUCCESSFULLY_BOOKED',
  Completed = 'COMPLETED',
  Failed = 'FAILED',
  FailedValidated = 'FAILED_VALIDATED',
  FailedCancelled = 'FAILED_CANCELLED',
  Cancelled = 'CANCELLED',
  Open = 'OPEN',
  Amended = 'AMENDED',
  Edited = 'EDITED',
}

export enum RouteStatus {
  Pending = 'PENDING',
  Completed = 'COMPLETED',
  Cancelled = 'CANCELLED',
  PartiallyCancelled = 'PARTIALLY_CANCELLED',
  Open = 'OPEN',
  PartiallyOpen = 'PARTIALLY_OPEN',
  CancelledAmended = 'CANCELLED_AMENDED',
  OpenAmended = 'OPEN_AMENDED',
  PartiallyCancelledAmended = 'PARTIALLY_CANCELLED_AMENDED',
  PartiallyOpenAmended = 'PARTIALLY_OPEN_AMENDED',
}

export enum TicketStatus {
  Cancelled = 'CANCELLED',
  Open = 'OPEN',
  CancelledAmended = 'CANCELLED_AMENDED',
  OpenAmended = 'OPEN_AMENDED',
}

export enum ExtraPaymentFeeType {
  AMENDMENT = 'amendment',
  UPGRADE = 'upgrade',
  COURIER = 'courier',
}

export enum TimePeriod {
  TODAY = 'today',
  LAST_WEEK = 'last_week',
  LAST_MONTH = 'last_month',
  CUSTOM_DATE_RANGE = 'custom_date_range',
  BY_DATE_OF_REFUND = 'by_date_of_refund',
  BY_DATE_OF_EXTRA_PAYMENT = 'by_date_of_extra_payment',
  BY_DATE_OF_AMENDMENT_FEE_RECEIVED = 'by_date_of_amendment_fee_received',
  BY_DATE_OF_CANCELLATION_SERVICE_FEE = 'by_date_of_cancellation_service_fee'
}

export enum TravelingStatus {
  COMPLETED = 'completed',
  PENDING = 'pending',
  TODAY = 'today',
  THIS_WEEK = 'this_week',
}
/* eslint-enable */
