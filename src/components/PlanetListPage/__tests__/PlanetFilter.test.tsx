import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { PlanetFilter } from '@/components/PlanetListPage/PlanetFilter';
import { act } from 'react';

describe('PlanetFilter', () => {
  const mockOnFilterChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  describe('Rendering', () => {
    it('should render search input', () => {
      render(<PlanetFilter onFilterChange={mockOnFilterChange} />);
      
      const input = screen.getByRole('searchbox');

      expect(input).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Search planets...')).toBeInTheDocument();
      expect(screen.getByLabelText('Search planets by name')).toBeInTheDocument();
    });
  });

  describe('Debouncing', () => {

    it('should debounce onFilterChange', async () => {
      render(<PlanetFilter onFilterChange={mockOnFilterChange} />);
      
      const input = screen.getByRole('searchbox');
      
      mockOnFilterChange.mockClear();
      
      fireEvent.change(input, { target: { value: 'T' } });
      jest.advanceTimersByTime(100);
      
      fireEvent.change(input, { target: { value: 'Ta' } });
      jest.advanceTimersByTime(100);
      
      fireEvent.change(input, { target: { value: 'Tatoo' } });
      
      expect(mockOnFilterChange).not.toHaveBeenCalled();
      
      act(() => {
        jest.advanceTimersByTime(300);
      });
      
      await waitFor(() => {
        expect(mockOnFilterChange).toHaveBeenCalledTimes(1);
        expect(mockOnFilterChange).toHaveBeenCalledWith('Tatoo');
      });
    });

  });
});
