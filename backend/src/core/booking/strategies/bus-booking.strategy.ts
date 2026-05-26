export class BusBookingStrategy {
  execute(payload: Record<string, unknown>) {
    return { type: 'bus', payload };
  }
}
