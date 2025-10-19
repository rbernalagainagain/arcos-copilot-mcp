import { StoreLocal } from "./store.local";
import type { Device } from "../../asset/domain/device/device";

export class PortfolioStore extends StoreLocal<{
  portfolio: Map<string, Device[]>;
}> {
  constructor() {
    super({
      portfolio: new Map<string, Device[]>(),
    });
  }
}
