export class HolidayBookingStrategy {
  execute(payload: Record<string, unknown>) {
    return { type: 'holiday', payload };
  }
}
