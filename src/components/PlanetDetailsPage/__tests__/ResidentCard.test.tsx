import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ResidentCard } from '@/components/PlanetDetailsPage/ResidentCard';
import type { ResidentWithDetails } from '@/types/resident';

describe('ResidentCard', () => {
  const mockResidentBasic: ResidentWithDetails = {
    name: 'Luke Skywalker',
    hair_color: 'blond',
    eye_color: 'blue',
    gender: 'male',
    url: 'https://swapi.dev/api/people/1/',
    species: [],
    vehicles: [],
  };

  const mockResidentWithSpecies: ResidentWithDetails = {
    ...mockResidentBasic,
    species: [
      { name: 'Human', url: 'https://swapi.dev/api/species/1/' },
    ],
  };

  const mockResidentWithVehicles: ResidentWithDetails = {
    ...mockResidentBasic,
    vehicles: [
      { name: 'Snowspeeder', model: 't-47', url: 'https://swapi.dev/api/vehicles/14/' },
      { name: 'Imperial Speeder Bike', model: '74-Z', url: 'https://swapi.dev/api/vehicles/30/' },
    ],
  };

  describe('Rendering Basic Info', () => {
    it('should render all basic information', () => {
      render(<ResidentCard resident={mockResidentBasic} />);

      // Name
      expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();

      // Physical attributes
      expect(screen.getByText(/Hair color:/)).toBeInTheDocument();
      expect(screen.getByText(/blond/)).toBeInTheDocument();
      expect(screen.getByText(/Eye color:/)).toBeInTheDocument();
      expect(screen.getByText(/blue/)).toBeInTheDocument();

      // Gender
      expect(screen.getByText(/Gender:/)).toBeInTheDocument();
      expect(screen.getByText(/male/)).toBeInTheDocument();
    });
  });

  describe('Species Section', () => {
    it('should not render species section when empty', () => {
      render(<ResidentCard resident={mockResidentBasic} />);

      expect(screen.queryByText(/Species:/)).not.toBeInTheDocument();
    });

    it('should render species section with multiple species', () => {

      render(<ResidentCard resident={mockResidentWithSpecies} />);

      expect(screen.getByText('Human')).toBeInTheDocument();
    });
  });

  describe('Vehicles Section', () => {
    it('should not render vehicles section when empty', () => {
      render(<ResidentCard resident={mockResidentBasic} />);

      expect(screen.queryByText(/Vehicles:/)).not.toBeInTheDocument();
    });

    it('should render vehicles section with vehicles', () => {
      render(<ResidentCard resident={mockResidentWithVehicles} />);

      expect(screen.getByText(/Vehicles:/)).toBeInTheDocument();
      expect(screen.getByText(/Snowspeeder/)).toBeInTheDocument();
      expect(screen.getByText(/Imperial Speeder Bike/)).toBeInTheDocument();
    });
  });
});
