export class HotelBookingStrategy {
  execute(payload: Record<string, unknown>) {
    return { type: 'hotel', payload };
  }
}
