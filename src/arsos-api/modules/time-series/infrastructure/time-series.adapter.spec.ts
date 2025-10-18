import { TimeSeriesAdapter } from './time-series.adapter';
import { TimeSeriesDtoMother } from './time-series-dto.mother';
import { TimeSeriesMother } from '../domain/time-series.mother';

describe('TimeSeriesAdapter', () => {
  it('should transform TimeSeriesDataPointDto to TimeSeries', () => {
    const dto = TimeSeriesDtoMother.activePowerSeriesDto()[0];
    const result = new TimeSeriesAdapter().toModel(dto);

    expect(result).toEqual(TimeSeriesMother.activePowerSeries()[0]);
    expect(result.ts).toBeInstanceOf(Date);
    expect(result.ts.toISOString()).toBe(new Date(dto.Ts).toISOString());
  });
});
