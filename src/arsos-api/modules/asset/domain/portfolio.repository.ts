export interface PortfolioRepository {
  seedPortfolio(): Promise<void>;
  isStalePortfolio(): Promise<boolean>;
}
