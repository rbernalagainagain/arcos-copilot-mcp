import { SiteTechnology } from '../../site/domain/site-technology';
import { DeviceTypeEnum } from '../../core/types/device-type';
import { Alarm } from './alarm';
import { EventOperatorNote } from './event-operator-note';
import { ArsosEventDto } from '../infrastructure/arsos-event-dto';
import { EventSeverity, isEventSeverity } from './event-severity';
import { EventIecCategory, isEventIecCategory } from './event-iec-category';
import { EventType, isEventType } from './event-type';
import { Asset, getAssetGroup } from '../../asset';

export class EventAdapter {
  toAlarm(event: ArsosEventDto, asset: Asset | null): Alarm {
    const operatorNote = this.hasOperatorNote(event)
      ? event.operatorNote
      : null;

    return {
      ...event,
      acknowledgeDate: event.acknowledgeDate,
      acknowledgeMessage: event.acknowledgeMessage,
      acknowledgeUser: event.acknowledgeUser,
      alarmCode: event.alarmCode,
      componentName: event.componentName || '',
      closeEventLogId: event.closeEventLogId,
      endDate: event.endDate,
      message: event.message,
      duration: event.duration,
      label: event.label,
      sitePath: event.sitePath,
      openEventLogId: event.openEventLogId,
      id: String(event.id),
      type: this.mapType(event.type),
      siteLabel: event.siteLabel,
      startDate: event.startDate,
      streamName: event.streamName,
      streamValue: event.streamValue,
      path: event.path,
      assetGroup: asset?.type ? getAssetGroup(asset.type) : null,
      assetType: asset?.type ?? null,
      timezone: asset?.timezone ?? null,
      comments: event.operatorNote?.comments || 0,
      iecCategory: this.mapIecCategory(event.iecCategory),
      operatorNote: operatorNote as EventOperatorNote,
      severity: this.mapSeverity(event.severity),
      hasAcknowledge: !!event.acknowledgeDate,
      isActive: !!event.endDate,
      siteTechnology: event.sitePath
        ? this.inferSiteType(event.sitePath)
        : null,
    };
  }

  inferSiteType(sitePath: string): SiteTechnology {
    const sitePrefix = sitePath.split('_')[0];
    switch (sitePrefix) {
      case 'PARK':
        return DeviceTypeEnum.WindSite;
      case 'TSOLAR':
        return DeviceTypeEnum.TSolarSite;
      case 'HYDRO':
        return DeviceTypeEnum.HydroSite;
      case 'COGEN':
        return DeviceTypeEnum.CogenerationSite;
      case 'SITE':
        return DeviceTypeEnum.GenericSite;
      case 'BIO':
        return DeviceTypeEnum.BioSite;
      case 'SOLAR':
        return DeviceTypeEnum.PVSite;
      case 'SET':
        return DeviceTypeEnum.Substation;
      default:
        return DeviceTypeEnum.GenericSite;
    }
  }

  private hasOperatorNote({ operatorNote }: ArsosEventDto): boolean {
    if (!operatorNote) {
      return false;
    }

    const {
      type,
      iecCategory,
      severity,
      userCode,
      message,
      componentName,
      comments,
    } = operatorNote;
    return [
      type,
      iecCategory,
      severity,
      userCode,
      message,
      componentName,
      comments,
    ].some((field) => field !== null);
  }

  private mapSeverity(severity: string | null): EventSeverity {
    const eventSeverity = severity?.toLowerCase();
    return isEventSeverity(eventSeverity) ? eventSeverity : 'indeterminate';
  }

  private mapType(type: string): EventType {
    const eventType = type?.toLowerCase();
    return isEventType(eventType) ? eventType : 'alarm';
  }

  private mapIecCategory(iecCategory: string): EventIecCategory | null {
    const eventIecCategory = iecCategory
      ? iecCategory.toLowerCase().replace(/\s+/g, '')
      : null;
    return isEventIecCategory(eventIecCategory) ? eventIecCategory : null;
  }
}
