import type { NestedKeyOf } from "../../../core/types/nested-keys";
import { assetFieldMap } from "../../infrastructure/asset/asset-field-map";
import type { EntityField } from "../../infrastructure/entity-fields";
import type { Device } from "./device";
import type { AssetPartial } from "../asset/asset-partial";
import type { DeviceType } from "./device-type";
import { isSite } from "../is-site";
import { isGU } from "../is-gu";
import type { Asset } from "../asset/asset";
import { setPath } from "../../../core/set-path";
import { isString } from "../../../core/string/is-string";

export class DeviceAdapter {
  toAsset(device: Device): Asset {
    const { attributes, children, ...rest } = device;
    const { timezone, country, ...fields } = this.extractFields({
      ...attributes,
      ...rest,
    });

    // @ts-ignore
    return {
      ...fields,
      country: country || "",
      timezone: timezone || "",
      id: device.id,
      marketCurrency: "EUR",
      label: device.label,
      identifier: device.identifier,
      isSite: isSite(device.type),
      isGU: isGU(device.type),
      children: children.map((child) => this.toAsset(child)),
      ...(!isSite(device.type) && {
        parentPath: device.name.split(".")[0],
      }),
    };
  }

  private extractFields(fields: Record<string, unknown>): AssetPartial {
    return Object.keys(fields).reduce((acc, field) => {
      const key = this.mapAssetFieldKey(field);
      if (!key) {
        return acc;
      }

      const value = fields[field];
      return setPath(acc, key, this.mapAssetValue(key, value)) as AssetPartial;
    }, {} as AssetPartial);
  }

  private mapAssetFieldKey(field: string): NestedKeyOf<AssetPartial> | null {
    if (!(field in assetFieldMap)) {
      return null;
    }

    return assetFieldMap[field as EntityField];
  }

  private mapAssetValue(
    key: NestedKeyOf<AssetPartial>,
    value: unknown,
  ): Asset[keyof Asset] {
    switch (key) {
      case "path":
        return this.mapAssetStringValue(value, false);
      case "name":
        return this.mapAssetStringValue(value);
      case "type":
        return this.mapAssetTypeValue(value);
      case "latitude":
        return this.mapAssetNumberValue(value);
      case "longitude":
        return this.mapAssetNumberValue(value);
      case "country":
        return this.mapCountryValue(value);
      case "activePowerCommited":
        return this.mapAssetNumberValue(value);
      case "ratedPower":
        return this.mapAssetNumberValue(value);
      case "controlSystem":
        return this.mapAssetStringValue(value);
      case "regulatorType":
        return this.mapAssetStringValue(value);
      case "tsoOrder":
        return this.mapAssetNumberValue(value);
      case "hasPriceRobot": {
        return !!value;
      }
      case "setpointReference":
        return this.mapAssetNumberValue(value);
      case "tsoGridCodes.po92regulation":
        return this.mapValueFromAllowList(value, ["none", "local", "remote"]);
      case "tsoGridCodes.po311srap":
        return this.mapValueFromAllowList(value, ["yes", "no"]);
      case "tsoGridCodes.po75srad":
        return this.mapValueFromAllowList(value, ["yes", "no"]);
      case "pinnedByOperator":
        return this.mapBooleanValue(value);
      case "operatorNotes":
        return this.mapAssetStringValue(value);
      case "assignedOperator":
        return this.mapAssetStringValue(value);
      case "cosPhiMax":
        return this.mapAssetNumberValue(value);
      case "cosPhiMin":
        return this.mapAssetNumberValue(value);
      case "timezone":
        return this.mapAssetStringValue(value);
      // istanbul ignore next
      default:
        return null;
    }
  }

  private mapBooleanValue(value: unknown): boolean | null {
    return value === "true" || value === true;
  }

  private mapAssetStringValue(value: unknown, nullable = true): string | null {
    if (nullable && value === "") {
      return null;
    }

    return String(value);
  }
  private mapAssetNumberValue(value: unknown, nullable = true): number | null {
    if (nullable && value === "") {
      return null;
    }

    return Number(value);
  }

  private mapCountryValue(value: unknown): string | null {
    if (!value || !isString(value)) {
      return null;
    }

    return value.toUpperCase();
  }

  private mapAssetTypeValue(value: unknown): DeviceType {
    return value as DeviceType;
  }

  private mapValueFromAllowList<AllowedValue>(
    value: unknown,
    allowedValues: AllowedValue[],
  ): AllowedValue | null {
    if (!this.isAllowedValue(value, allowedValues)) {
      return null;
    }
    return value;
  }

  private isAllowedValue<AllowedValue>(
    value: unknown,
    allowedValues: AllowedValue[],
  ): value is AllowedValue {
    return allowedValues.includes(value as AllowedValue);
  }
}
