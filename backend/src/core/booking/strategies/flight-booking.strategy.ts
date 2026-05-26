export class FlightBookingStrategy {
  execute(payload: Record<string, unknown>) {
    return { type: 'flight', payload };
  }
}
