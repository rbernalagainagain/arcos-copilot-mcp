import type { PortfolioRepository } from "../domain/portfolio.repository";
import type { Device } from "../domain/device/device";
import type { PortfolioDto } from "./portfolio-dto";
import type { PortfolioStore } from "../../core/store/portfolio.store";
import type { HttpService } from "../../core/types/http.service";
import { PortfolioAdapter } from "./portfolio.adapter";

export class PortfolioHttpRepository implements PortfolioRepository {
  private portfolioHash: number | null = null;

  constructor(
    private readonly http: HttpService,
    private readonly portfolioStore: PortfolioStore,
  ) {}

  async seedPortfolio(): Promise<void> {
    const dto = await this.http.get<PortfolioDto>(
      "/api/arsos-api/asset/portfolio",
    );
    const portfolio = new PortfolioAdapter().toModel(dto);
    // TODO only to test display **remove**
    // const portfolio = new PortfolioAdapter().toModel(
    //   PortfolioDtoMother.gnera(),
    // );
    this.portfolioHash = portfolio.hash;
    const portfolioMap = new Map<string, Device[]>();
    this.bulkPutPortfolio(portfolio.devices, portfolioMap);
    this.portfolioStore.set({
      portfolio: portfolioMap,
    });
  }

  private bulkPutPortfolio(
    devices: Device[],
    portfolioMap: Map<string, Device[]>,
  ): void {
    devices.forEach((device) => {
      if (device.children.length) {
        this.bulkPutPortfolio(device.children, portfolioMap);
      }

      const devicesWithSameName = portfolioMap.get(device.name) ?? [];
      devicesWithSameName.push(device);
      portfolioMap.set(device.name, devicesWithSameName);
    });
  }

  async isStalePortfolio(): Promise<boolean> {
    const localHash = this.portfolioHash;
    const portfolio = this.portfolioStore.value().portfolio;
    const isPortfolioEmptyOrHashMissing = !localHash || !portfolio.size;

    if (isPortfolioEmptyOrHashMissing) {
      return true;
    }
    const { hash } = await this.http.get<{
      hash: number;
    }>("/api/arsos-api/asset/portfolio?hashOnly=true");
    return localHash !== hash;
  }
}
