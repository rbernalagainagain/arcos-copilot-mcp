import { TimeSeries } from './time-series';
import { TimeSeriesPayload } from './time-series-payload';

export interface TimeSeriesRepository {
  getTimeSeriesDataByMeasures(
    timeSeriesPayload: TimeSeriesPayload,
  ): Promise<TimeSeries[]>;
}
