import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { Pagination } from '@/components/PlanetListPage/Pagination';

describe('Pagination', () => {
  const mockOnNextPage = jest.fn();
  const mockOnPreviousPage = jest.fn();
  const mockOnGoToPage = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render pagination buttons', () => {
      render(
        <Pagination
          currentPage={2}
          totalPages={5}
          onNextPage={mockOnNextPage}
          onPreviousPage={mockOnPreviousPage}
          onGoToPage={mockOnGoToPage}
        />
      );

      expect(screen.getByRole('button', { name: /previous/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /next/i })).toBeInTheDocument();
      for (let i = 1; i <= 5; i++) {
        expect(screen.getByRole('button', { name: `Go to page ${i}` })).toBeInTheDocument();
      }
    });
  });

  describe('Button clicks', () => {
    it('should call onNextPage when next button is clicked', async () => {
      const user = userEvent.setup();
      
      render(
        <Pagination
          currentPage={2}
          totalPages={5}
          onNextPage={mockOnNextPage}
          onPreviousPage={mockOnPreviousPage}
          onGoToPage={mockOnGoToPage}
        />
      );

      const nextButton = screen.getByRole('button', { name: /next/i });
      await user.click(nextButton);

      expect(mockOnNextPage).toHaveBeenCalledTimes(1);
    });

    it('should call onPreviousPage when previous button is clicked', async () => {
      const user = userEvent.setup();
      
      render(
        <Pagination
          currentPage={2}
          totalPages={5}
          onNextPage={mockOnNextPage}
          onPreviousPage={mockOnPreviousPage}
          onGoToPage={mockOnGoToPage}
        />
      );

      const previousButton = screen.getByRole('button', { name: /previous/i });
      await user.click(previousButton);

      expect(mockOnPreviousPage).toHaveBeenCalledTimes(1);
    });

    it('should call onGoToPage with correct page number', async () => {
      const user = userEvent.setup();
      
      render(
        <Pagination
          currentPage={1}
          totalPages={5}
          onNextPage={mockOnNextPage}
          onPreviousPage={mockOnPreviousPage}
          onGoToPage={mockOnGoToPage}
        />
      );

      const page3Button = screen.getByRole('button', { name: 'Go to page 3' });
      await user.click(page3Button);

      expect(mockOnGoToPage).toHaveBeenCalledWith(3);
      expect(mockOnGoToPage).toHaveBeenCalledTimes(1);
    });
  });
});
