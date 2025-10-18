import { TimeSeriesDto } from './time-series-dto';

export class TimeSeriesDtoMother {
  static activePowerSeriesDto(): TimeSeriesDto[] {
    return [
      {
        Asset: 'BIO_Testaa_LPM',
        Ts: '2025-06-17T00:00:00.0000000+00:00',
      },
      {
        Asset: 'BIO_Test_Error_Input_oH0',
        Ts: '2025-06-17T00:00:00.0000000+00:00',
      },
      {
        Asset: 'BIO_R_V20250604_Ywb',
        Ts: '2025-06-17T00:00:00.0000000+00:00',
      },
      {
        Asset: 'COGEN_Bela_Test_Bela_kRJ',
        Ts: '2025-06-17T00:00:00.0000000+00:00',
      },
      {
        Asset: 'HYDRO_Test_Carmen_nla',
        Ts: '2025-06-17T00:00:00.0000000+00:00',
      },
      {
        Asset: 'PARK_Planta_YH_AbY',
        Ts: '2025-06-17T00:00:00.0000000+00:00',
      },
      {
        Asset: 'PARK_Charlie_GM_Site_cig',
        Ts: '2025-06-17T00:00:00.0000000+00:00',
      },
      {
        Asset: 'PARK_Asas_LkC',
        Ts: '2025-06-17T00:00:00.0000000+00:00',
        ActivePower: 0.9004,
      },
      {
        Asset: 'PARK_MICROSERVICE_TEST_amI',
        Ts: '2025-06-17T00:00:00.0000000+00:00',
        ActivePower: 27003.681,
      },
      {
        Asset: 'PARK_Laura_Wind_lP3',
        Ts: '2025-06-17T00:00:00.0000000+00:00',
        ActivePower: 8995.2583,
      },
      {
        Asset: 'SOLAR_Site_Test_Data_Streams_6wJ',
        Ts: '2025-06-17T00:00:00.0000000+00:00',
        ActivePower: 611693.6872,
      },
    ];
  }
}
