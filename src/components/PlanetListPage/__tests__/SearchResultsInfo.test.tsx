import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { SearchResultsInfo } from '@/components/PlanetListPage/SearchResultsInfo';

describe('SearchResultsInfo', () => {
  describe('Rendering Behavior', () => {
    it('should not render when no search term', () => {
      const { container } = render(
        <SearchResultsInfo 
          searchTerm="" 
          totalResults={60} 
          currentPage={1} 
          totalPages={6} 
        />
      );
      
      expect(container.firstChild).toBeNull();
    });

    it('should show results count with pagination info', () => {
      render(
        <SearchResultsInfo 
          searchTerm="a" 
          totalResults={15} 
          currentPage={1} 
          totalPages={2} 
        />
      );
      
      expect(screen.getByText(/found 15 planets/i)).toBeInTheDocument();
      expect(screen.getByText(/page 1 of 2/i)).toBeInTheDocument();
    });
  });

});
