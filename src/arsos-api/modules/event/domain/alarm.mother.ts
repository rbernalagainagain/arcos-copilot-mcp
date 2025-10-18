import { Paginated } from '../../core/types/paginated';
import { Alarm } from './alarm';

export class AlarmMother {
  static alarm(alarmData: Partial<Alarm> = {}): Alarm {
    return {
      id: '90812980',
      type: 'warning',
      severity: 'warning',
      startDate: '2025-02-20T14:59:44Z',
      endDate: null,
      path: 'SET_DosHermanas',
      label: 'DSHYG01 SET DOS HERMANAS',
      sitePath: 'SET_DosHermanas',
      siteLabel: 'DSHYG01 SET DOS HERMANAS',
      message: '[132kV_TRF] OLTC-Maniobra en Progreso',
      iecCategory: 'informationunavailable',
      componentName: null,
      operatorNote: null,
      acknowledgeDate: null,
      acknowledgeUser: null,
      acknowledgeMessage: null,
      hasAcknowledge: false,
      isActive: true,
      siteTechnology: 'WindSite',
      deviceType: 'WindTurbine',
      openEventLogId: 1,
      duration: 1,
      alarmCode: 'alarmCode',
      comments: 0,
      assetType: 'Substation',
      assetGroup: 'substation',
      timezone: 'Europe/Madrid',
      streamName: 'streamName',
      streamValue: 'streamValue',
      ...alarmData,
    };
  }

  static paginatedAlarms(alarms?: Partial<Alarm>[]): Paginated<Alarm> {
    const fixtureAlarms = alarms
      ? alarms.map((alarm) => AlarmMother.alarm(alarm))
      : [this.alarm()];
    return {
      paging: {
        page: 1,
        count: fixtureAlarms.length,
        total: fixtureAlarms.length,
        totalPages: 1,
      },
      data: fixtureAlarms,
    };
  }
}
