import { Adapter } from '../../core/types/adapter';
import { TimeSeries } from '../domain/time-series';
import { TimeSeriesDto } from './time-series-dto';

export class TimeSeriesAdapter implements Adapter<TimeSeries, TimeSeriesDto> {
  toModel(dto: TimeSeriesDto): TimeSeries {
    const { Asset, Ts, ...rest } = dto;

    return {
      asset: Asset,
      ts: new Date(Ts),
      ...rest,
    };
  }
}
