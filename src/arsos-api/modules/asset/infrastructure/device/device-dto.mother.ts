import { DeviceDto } from './device-dto';

export class DeviceDtoMother {
  static devicesDtoWithObligatoryFields(): DeviceDto[] {
    return [
      {
        id: '2c47f210-ccee-11ef-ae04-ade30ef1c2e5',
        name: 'PARK_Aguila',
        label: 'WF Eagle',
        type: 'WindSite',
        createdTime: '2025-01-07T11:54:38.897+00:00',
        tenantId: '94a08a10-5b4a-11ed-9fb8-f3bb9e11b671',
        deviceProfileId: 'eb4664c0-5b4a-11ed-9fb8-f3bb9e11b671',
        attributes: {},
      },
    ];
  }

  static devicesDto(): DeviceDto[] {
    return [
      {
        ...this.devicesDtoWithObligatoryFields()[0],
        attributes: {
          AssignedOperator: '',
          readingGids: '*',
          ActivePowerCommited: 7010.0,
          country: 'ES',
          timezone: 'Europe/Madrid',
          ratedPower: 15000,
          selfConsumption: false,
          tsoOrder: 0,
          substationName: '',
          controlSystem: '',
          regulatorType: '',
          gesService:
            '{"GridAndMarket": true, "SecondLevelScada": false, "OperationAndMaintenance": false}',
          SetpointReference: 7010.0,
          longitude: '',
          siteOnboardingStatus:
            '{"Active":"False","Devices":"False","StaticData":"True","Connectivity":"True","DataChannels":"False","TsoConnection":"False","TsoValidation":"False","ActivationDate":"11/28/2024 19:05:39"}',
          datachannelStepSource: 'Web',
          contactMails: 'lsanchez+customer@greeneaglesolutions.com',
          latitude: 10.0,
          po92regulation: '',
          po311srap: '',
          po75srad: 'yes',
          OperatorNotes: '',
          PinnedByOperator: false,
          'calculations.price.profitability.enabled': false,
        },
      },
      {
        id: '52aadab0-6037-11ed-8f5b-03f6d098b5e5',
        name: 'PARK_Aguila.Meteo.001',
        label: 'Meteo Lluvia',
        type: 'Meteo',
        createdTime: '2022-11-09T14:03:44.475+00:00',
        tenantId: '94a08a10-5b4a-11ed-9fb8-f3bb9e11b671',
        deviceProfileId: 'ec88cfd0-5b4a-11ed-9fb8-f3bb9e11b671',
        attributes: {
          provisionState: 'provisioned',
          csModelId: 858810175,
          towerHeight: 0.0,
          Latitude: 0,
          Longitude: 0,
          RatedPower: 0,
          country: '',
          timezone: 'Europe/Paris',
        },
      },
      {
        id: '52660980-6037-11ed-8f5b-03f6d098b5e5',
        name: 'PARK_Aguila.Nordex.001',
        label: 'WTG Sauce 001',
        type: 'WindTurbine',
        createdTime: '2022-11-09T14:03:44.024+00:00',
        tenantId: '94a08a10-5b4a-11ed-9fb8-f3bb9e11b671',
        deviceProfileId: 'eb836dc0-5b4a-11ed-9fb8-f3bb9e11b671',
        attributes: {
          'birdcontrol.enabled': true,
          provisionState: 'provisioned',
          csModelId: 44,
          template: 'WindTurbine',
          towerHeight: 80.0,
          latitude: 41.7284937,
          longitude: -1.312374868,
          oemManufacturer: 'Nordex',
          oemModel: 'N43',
          ratedPower: 1300,
          'control.nordex.username': 'foo',
          controlSystem: 'AgnosticEnable',
          'control.nordex.password': '1234',
          OemName: 'Nordex',
          country: 'FR',
          timezone: 'Europe/Paris',
        },
      },
    ];
  }
}
