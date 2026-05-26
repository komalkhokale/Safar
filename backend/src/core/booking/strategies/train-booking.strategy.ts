export class TrainBookingStrategy {
  execute(payload: Record<string, unknown>) {
    return { type: 'train', payload };
  }
}
