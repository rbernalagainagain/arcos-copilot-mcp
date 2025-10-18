import { HttpService } from '@arsos/sdk';
import { TimeSeriesRepository } from '../domain/time-series.repository';
import { TimeSeries } from '../domain/time-series';
import { TimeSeriesPayload } from '../domain/time-series-payload';
import { TimeSeriesDto } from './time-series-dto';
import { TimeSeriesAdapter } from './time-series.adapter';

export class TimeSeriesHttpRepository implements TimeSeriesRepository {
  private readonly baseUrl = '/api/arsos-api/historian/timeseries';

  constructor(private readonly httpService: HttpService) {}

  async getTimeSeriesDataByMeasures(
    timeSeriesPayload: TimeSeriesPayload,
  ): Promise<TimeSeries[]> {
    const dto = await this.httpService.post<{
      data: TimeSeriesDto[];
    }>(this.baseUrl, {
      from: timeSeriesPayload.from,
      to: timeSeriesPayload.to,
      assets: timeSeriesPayload.assets,
      measures: timeSeriesPayload.measures,
      //samplerate: '01:00:00',
      //filled: true,
    });
    const adapter = new TimeSeriesAdapter();
    return dto.data.map(adapter.toModel);
  }
}
