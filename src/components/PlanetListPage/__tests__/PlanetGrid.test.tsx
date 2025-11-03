import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { PlanetGrid } from '@/components/PlanetListPage/PlanetGrid';
import type { PlanetWithFilms } from '@/types/planets';

jest.mock('@/components/PlanetListPage/PlanetCard', () => ({
  PlanetCard: ({ planet }: { planet: PlanetWithFilms }) => (
    <div data-testid={`planet-card-${planet.name}`}>{planet.name}</div>
  ),
}));

describe('PlanetGrid', () => {
  const mockPlanets: PlanetWithFilms[] = [
    {
      name: 'Tatooine',
      url: 'https://swapi.dev/api/planets/1/',
      terrain: 'desert',
      diameter: '10465',
      climate: 'arid',
      films: [],
    },
    {
      name: 'Alderaan',
      url: 'https://swapi.dev/api/planets/2/',
      terrain: 'grasslands',
      diameter: '12500',
      climate: 'temperate',
      films: [],
    },
    {
      name: 'Yavin IV',
      url: 'https://swapi.dev/api/planets/3/',
      terrain: 'jungle',
      diameter: '10200',
      climate: 'temperate',
      films: [],
    },
  ];

  describe('Rendering', () => {
    it('should render all planets with correct count', () => {
      render(<PlanetGrid planets={mockPlanets} />);
      
      expect(screen.getByTestId('planet-card-Tatooine')).toBeInTheDocument();
      expect(screen.getByTestId('planet-card-Alderaan')).toBeInTheDocument();
      expect(screen.getByTestId('planet-card-Yavin IV')).toBeInTheDocument();
      
      const cards = screen.getAllByTestId(/planet-card-/);
      expect(cards).toHaveLength(3);
    });
  });
});
