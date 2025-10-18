import { MeasureInventoryItem } from './measure-inventory-item';

export class MeasureInventoryItemMother {
  static create(): MeasureInventoryItem[] {
    return [
      {
        name: 'active',
        description: 'foo',
        unit: '',
      },
      {
        name: 'ActivePower',
        unit: '',
      },
      {
        name: 'CS_CommState',
        unit: '',
      },
      {
        name: 'CS_MarketEnergyPrice',
        unit: '',
      },
      {
        name: 'CS_SetpointByAGC',
        unit: '',
      },
      {
        name: 'CS_SetpointByAGCActive',
        unit: '',
      },
      {
        name: 'CS_SetpointByPrice',
        unit: '',
      },
      {
        name: 'CS_SetpointByPriceActive',
        unit: '',
      },
      {
        name: 'CS_SetpointMotive',
        unit: '',
      },
      {
        name: 'CS_SetpointRecommended',
        unit: '',
      },
      {
        name: 'CS_StatusFlags',
        unit: '',
      },
      {
        name: 'HMI_StatusCat',
        unit: '',
      },
      {
        name: 'inactivityAlarmTime',
        unit: '',
      },
      {
        name: 'Irradiance',
        unit: '',
      },
      {
        name: 'lastActivityTime',
        unit: '',
      },
      {
        name: 'lastConnectTime',
        unit: '',
      },
      {
        name: 'lastDisconnectTime',
        unit: '',
      },
      {
        name: 'ReactivePower',
        unit: '',
      },
      {
        name: 'SetpointApplied',
        unit: '',
      },
      {
        name: 'SetpointMotive',
        unit: '',
      },
      {
        name: 'SetpointMotiveRequest',
        unit: '',
      },
      {
        name: 'SetpointReceived',
        unit: '',
      },
      {
        name: 'SetpointRequest',
        unit: '',
      },
      {
        name: 'TelemetryREECumulativeNonComplianceMonths',
        unit: '',
      },
      {
        name: 'TelemetryREECurrentNonCompliance',
        unit: '',
      },
      {
        name: 'Temperature',
        unit: 'ºC',
      },
      {
        name: 'WindDirection',
        unit: '',
      },
      {
        name: 'WindSpeed',
        unit: '',
      },
    ];
  }
}
