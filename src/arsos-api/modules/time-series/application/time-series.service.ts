import { TimeSeriesRepository } from '../domain/time-series.repository';
import { TimeSeries } from '../domain/time-series';
import { TimeSeriesPayload } from '../domain/time-series-payload';

export class TimeSeriesService {
  constructor(
    private readonly timeSeriesHttpRepository: TimeSeriesRepository,
  ) {}

  getTimeSeriesData(
    timeSeriesPayload: TimeSeriesPayload,
  ): Promise<TimeSeries[]> {
    return this.timeSeriesHttpRepository.getTimeSeriesDataByMeasures(
      timeSeriesPayload,
    );
  }
}
