import { TimeSeriesPayload } from './time-series-payload';

export class TimeSeriesPayloadMother {
  static create(overrides: Partial<TimeSeriesPayload> = {}): TimeSeriesPayload {
    return {
      assets: ['test-asset'],
      measures: ['ActivePower', 'WindSpeed'],
      from: '2024-01-01T00:00:00Z',
      to: '2024-01-01T01:00:00Z',
      samplerate: '01:00:00',
      filled: true,
      timezone: 'Europe/Madrid',
      ...overrides,
    };
  }
}
