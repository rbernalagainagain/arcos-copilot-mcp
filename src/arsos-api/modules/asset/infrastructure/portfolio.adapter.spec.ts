import { PortfolioAdapter } from './portfolio.adapter';
import { PortfolioDtoMother } from './portfolio-dto.mother';

describe('PortfolioAdapter', () => {
  it('should transform portfolio dto to portfolio', () => {
    // const result = new PortfolioAdapter().toModel(PortfolioDtoMother.rwe());
    // console.log(result);
    // expect(result).toEqual(PortfolioMother.realPortfolio());
  });

  it.skip('should throw an error when devices not found', () => {
    expect(() =>
      new PortfolioAdapter().toModel({
        ...PortfolioDtoMother.realPortfolioDto(),
        relations: [
          ...PortfolioDtoMother.realPortfolioDto().relations,
          {
            from: {
              entityType: 1,
              id: 'foo',
            },
            to: {
              entityType: 1,
              id: 'not found',
            },
            type: 'bar',
            typeGroup: 1,
          },
        ],
      }),
    ).toThrow('Device with id foo not found');
  });
});
