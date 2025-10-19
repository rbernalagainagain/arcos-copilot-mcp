import type { PortfolioRepository } from "../domain/portfolio.repository";

export class PortfolioService {
  constructor(private readonly portfolioRepository: PortfolioRepository) {}

  async seedPortfolio(): Promise<void> {
    const isStale = await this.portfolioRepository.isStalePortfolio();
    if (!isStale) {
      return;
    }
    return this.portfolioRepository.seedPortfolio();
  }
}
