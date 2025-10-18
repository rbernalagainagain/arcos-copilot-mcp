import { mock } from 'jest-mock-extended';
import { PortfolioRepository } from '../domain/portfolio.repository';
import { PortfolioService } from './portfolio.service';

describe('PortfolioService', () => {
  it('should call portfolio repository when portfolio is stale', async () => {
    const { portfolioRepository, portfolioService } = setup();
    portfolioRepository.isStalePortfolio.mockResolvedValueOnce(true);

    await portfolioService.seedPortfolio();

    expect(portfolioRepository.seedPortfolio).toHaveBeenCalled();
  });

  it('should not call portfolio repository when portfolio is not stale', async () => {
    const { portfolioRepository, portfolioService } = setup();
    portfolioRepository.isStalePortfolio.mockResolvedValueOnce(false);

    await portfolioService.seedPortfolio();
    expect(portfolioRepository.seedPortfolio).not.toHaveBeenCalled();
  });
});

function setup() {
  const portfolioRepository = mock<PortfolioRepository>();

  return {
    portfolioRepository,
    portfolioService: new PortfolioService(portfolioRepository),
  };
}
