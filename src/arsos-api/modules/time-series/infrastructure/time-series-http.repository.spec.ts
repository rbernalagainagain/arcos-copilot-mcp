import { mock } from 'jest-mock-extended';
import { TimeSeriesHttpRepository } from './time-series-http.repository';
import { HttpService } from '@arsos/sdk';
import { TimeSeriesDtoMother } from './time-series-dto.mother';
import { TimeSeriesMother } from '../domain/time-series.mother';
import { TimeSeriesPayloadMother } from '../domain/time-series-payload.mother';

describe('TimeSeriesHttpRepository', () => {
  it('getTimeSeriesDataByMeasures should call http client with correct url and payload', async () => {
    const { httpClient, payload, timeSeriesHttpRepository } = setup();

    await timeSeriesHttpRepository.getTimeSeriesDataByMeasures(payload);
    const expectedPayload = {
      from: payload.from,
      to: payload.to,
      assets: payload.assets,
      measures: payload.measures,
      //samplerate: '00:01:00:00',
      //filled: true,
    };

    expect(httpClient.post).toHaveBeenCalledWith(
      '/api/arsos-api/historian/timeseries',
      expectedPayload,
    );
  });

  it('getTimeSeriesDataByMeasures should return time series data', async () => {
    const { payload, timeSeriesHttpRepository } = setup();

    const actual =
      await timeSeriesHttpRepository.getTimeSeriesDataByMeasures(payload);

    expect(actual).toEqual(TimeSeriesMother.activePowerSeries());
  });
});

function setup() {
  const httpClient = mock<HttpService>();
  httpClient.post.mockResolvedValue({
    data: TimeSeriesDtoMother.activePowerSeriesDto(),
  });

  const payload = TimeSeriesPayloadMother.create();
  const timeSeriesHttpRepository = new TimeSeriesHttpRepository(httpClient);

  return {
    httpClient,
    payload,
    timeSeriesHttpRepository,
  };
}
