import { mock } from 'jest-mock-extended';
import { TimeSeriesService } from './time-series.service';
import { TimeSeriesRepository } from '../domain/time-series.repository';
import { TimeSeriesMother } from '../domain/time-series.mother';
import { TimeSeriesPayloadMother } from '../domain/time-series-payload.mother';

describe('TimeSeriesService', () => {
  it('should call repository with correct payload', async () => {
    const { timeSeriesService, timeSeriesRepository } = setup();
    const payload = TimeSeriesPayloadMother.create();

    await timeSeriesService.getTimeSeriesData(payload);

    expect(
      timeSeriesRepository.getTimeSeriesDataByMeasures,
    ).toHaveBeenCalledWith(payload);
  });

  it('should return time series data on successful repository call', async () => {
    const { timeSeriesService } = setup();
    const payload = TimeSeriesPayloadMother.create();

    const actual = await timeSeriesService.getTimeSeriesData(payload);

    expect(actual).toEqual(TimeSeriesMother.activePowerSeries());
  });

  it('should propagate errors from repository', async () => {
    const { timeSeriesService, timeSeriesRepository } = setup();
    const payload = TimeSeriesPayloadMother.create();
    const expectedError = new Error('Repository error');

    timeSeriesRepository.getTimeSeriesDataByMeasures.mockRejectedValueOnce(
      expectedError,
    );

    await expect(timeSeriesService.getTimeSeriesData(payload)).rejects.toThrow(
      expectedError,
    );
  });
});

function setup() {
  const timeSeriesRepository = mock<TimeSeriesRepository>();

  timeSeriesRepository.getTimeSeriesDataByMeasures.mockResolvedValue(
    TimeSeriesMother.activePowerSeries(),
  );

  return {
    timeSeriesRepository,
    timeSeriesService: new TimeSeriesService(timeSeriesRepository),
  };
}
