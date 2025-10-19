import type { Adapter } from "../../core/types/adapter";
import type { Portfolio } from "../domain/portfolio";
import type { PortfolioDto } from "./portfolio-dto";
import type { DeviceDto } from "./device/device-dto";
import type { Device } from "../domain/device/device";
import type { DeviceType } from "../domain/device/device-type";

export class PortfolioAdapter implements Adapter<Portfolio, PortfolioDto> {
  private readonly deviceMap = new Map<string, DeviceDto>();
  private readonly allChildrenIds = new Set<string>();
  private readonly relationsMap = new Map<string, string[]>();

  toModel(dto: PortfolioDto): Portfolio {
    if (!dto) {
      throw new Error("PortfolioDto is null or undefined");
    }
    if (!dto.devices) {
      throw new Error("PortfolioDto.devices is null or undefined. Received: " + JSON.stringify(dto));
    }
    if (!dto.relations) {
      throw new Error("PortfolioDto.relations is null or undefined. Received: " + JSON.stringify(dto));
    }
    
    dto.devices.forEach((device) => {
      this.deviceMap.set(device.id, device);
    });

    dto.relations.forEach((rel) => {
      this.allChildrenIds.add(rel.to.id);
    });
    const t: DeviceDto[] = [];
    this.deviceMap.forEach((device) => {
      if (!this.allChildrenIds.has(device.id)) {
        t.push(device);
      }
    });

    dto.relations.forEach(({ from, to }) => {
      if (!this.relationsMap.has(from.id)) {
        this.relationsMap.set(from.id, []);
      }
      this.relationsMap.get(from.id)?.push(to.id);
    });

    const allParents = [...this.relationsMap.keys()];

    const notParentNodes = new Set<string>();

    this.relationsMap.forEach((value) => {
      value.forEach((child) => {
        if (allParents.includes(child)) {
          notParentNodes.add(child);
        }
      });
    });

    const onlyParks = t.map((device) => device.id);

    return {
      tenant: dto.tenant,
      hash: dto.hash,
      devices: onlyParks
        .map((deviceId) => this.buildHierarchy(deviceId))
        .filter(Boolean),
    };
  }

  private buildHierarchy(deviceId: string): Device {
    const device = this.deviceMap.get(deviceId);
    if (device?.name === "SOLAR_Alarcos") {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      return null;
    }

    if (!device) {
      throw new Error(`Device with id ${deviceId} not found`);
    }

    return {
      ...device,
      ...this.parseDeviceName(device),
      createdTime: new Date(device.createdTime),
      type: device.type as DeviceType,
      children: (this.relationsMap.get(deviceId) || [])
        .map((deviceId) => this.buildHierarchy(deviceId))
        .filter(Boolean),
    };
  }

  private parseDeviceName(device: DeviceDto): Pick<Device, "identifier"> {
    const nameParts = device.name.split(".");
    return {
      // site: nameParts.length > 1 ? nameParts[0] : nameParts[0],
      identifier:
        nameParts.length > 2 ? nameParts.slice(2).join(".") : device.name,
    };
  }
}
