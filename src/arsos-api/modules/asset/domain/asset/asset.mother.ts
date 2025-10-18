import { Asset } from './asset';

export class AssetMother {
  static getAssetWithObligatoryFields(): Asset[] {
    return [
      {
        id: '2c47f210-ccee-11ef-ae04-ade30ef1c2e5',
        path: 'PARK_Aguila',
        name: 'WF Eagle',
        label: 'WF Eagle',
        type: 'WindSite',
        marketCurrency: 'EUR',
        country: 'ES',
        isSite: true,
        isGU: false,
        timezone: 'Europe/Madrid',
      },
    ];
  }

  static getAssets(): Asset[] {
    return [
      {
        ...AssetMother.getAssetWithObligatoryFields()[0],
        country: 'ES',
        ratedPower: 15000,
        controlSystem: null,
        setpointReference: 7010,
        longitude: null,
        latitude: 10,
        marketCurrency: 'EUR',
        activePowerCommited: 7010.0,
        regulatorType: null,
        tsoOrder: 0,
        hasPriceRobot: false,
        tsoGridCodes: {
          po92regulation: null,
          po311srap: null,
          po75srad: 'yes',
        },
        pinnedByOperator: false,
        operatorNotes: null,
        assignedOperator: null,
      },
      {
        country: 'ES',
        path: 'PARK_Aguila.Meteo.001',
        name: 'Meteo Lluvia',
        type: 'Meteo',
        id: '52aadab0-6037-11ed-8f5b-03f6d098b5e5',
        marketCurrency: 'EUR',
        label: 'Meteo Lluvia',
        isSite: false,
        isGU: false,
        timezone: 'Europe/Madrid',
      },
      {
        latitude: 41.7284937,
        longitude: -1.312374868,
        ratedPower: 1300,
        controlSystem: 'AgnosticEnable',
        country: 'FR',
        path: 'PARK_Aguila.Nordex.001',
        name: 'WTG Sauce 001',
        type: 'WindTurbine',
        id: '52660980-6037-11ed-8f5b-03f6d098b5e5',
        marketCurrency: 'EUR',
        label: 'WTG Sauce 001',
        isSite: false,
        isGU: true,
        timezone: 'Europe/Madrid',
      },
    ];
  }
}
