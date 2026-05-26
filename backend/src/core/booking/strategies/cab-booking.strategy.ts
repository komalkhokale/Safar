export class CabBookingStrategy {
  execute(payload: Record<string, unknown>) {
    return { type: 'cab', payload };
  }
}
