import { TimeSeries } from './time-series';

export class TimeSeriesMother {
  static activePowerSeries(): TimeSeries[] {
    return [
      {
        asset: 'BIO_Testaa_LPM',
        ts: new Date('2025-06-17T00:00:00.0000000+00:00'),
      },
      {
        asset: 'BIO_Test_Error_Input_oH0',
        ts: new Date('2025-06-17T00:00:00.0000000+00:00'),
      },
      {
        asset: 'BIO_R_V20250604_Ywb',
        ts: new Date('2025-06-17T00:00:00.0000000+00:00'),
      },
      {
        asset: 'COGEN_Bela_Test_Bela_kRJ',
        ts: new Date('2025-06-17T00:00:00.0000000+00:00'),
      },
      {
        asset: 'HYDRO_Test_Carmen_nla',
        ts: new Date('2025-06-17T00:00:00.0000000+00:00'),
      },
      {
        asset: 'PARK_Planta_YH_AbY',
        ts: new Date('2025-06-17T00:00:00.0000000+00:00'),
      },
      {
        asset: 'PARK_Charlie_GM_Site_cig',
        ts: new Date('2025-06-17T00:00:00.0000000+00:00'),
      },
      {
        asset: 'PARK_Asas_LkC',
        ts: new Date('2025-06-17T00:00:00.0000000+00:00'),
        ActivePower: 0.9004,
      },
      {
        asset: 'PARK_MICROSERVICE_TEST_amI',
        ts: new Date('2025-06-17T00:00:00.0000000+00:00'),
        ActivePower: 27003.681,
      },
      {
        asset: 'PARK_Laura_Wind_lP3',
        ts: new Date('2025-06-17T00:00:00.0000000+00:00'),
        ActivePower: 8995.2583,
      },
      {
        asset: 'SOLAR_Site_Test_Data_Streams_6wJ',
        ts: new Date('2025-06-17T00:00:00.0000000+00:00'),
        ActivePower: 611693.6872,
      },
    ];
  }
}
