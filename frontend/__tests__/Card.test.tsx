import { render, screen, fireEvent } from '@testing-library/react';
import Card from '../components/Card';
import { BoardProvider } from '../lib/store';
import { Card as CardType } from '../lib/types';

const mockCard: CardType = {
  id: 'test-card-1',
  title: 'Test Card Title',
  details: 'Test card details description'
};

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <BoardProvider>{children}</BoardProvider>
);

describe('Card Component', () => {
  it('renders card title and details', () => {
    render(
      <TestWrapper>
        <Card card={mockCard} />
      </TestWrapper>
    );

    expect(screen.getByText('Test Card Title')).toBeInTheDocument();
    expect(screen.getByText('Test card details description')).toBeInTheDocument();
  });

  it('renders card without details', () => {
    const cardWithoutDetails: CardType = {
      id: 'test-card-2',
      title: 'Card Without Details',
      details: ''
    };

    render(
      <TestWrapper>
        <Card card={cardWithoutDetails} />
      </TestWrapper>
    );

    expect(screen.getByText('Card Without Details')).toBeInTheDocument();
    expect(screen.queryByText('Test card details description')).not.toBeInTheDocument();
  });

  it('shows delete button on hover', () => {
    render(
      <TestWrapper>
        <Card card={mockCard} />
      </TestWrapper>
    );

    const deleteButton = screen.getByTitle('Delete card');
    expect(deleteButton).toBeInTheDocument();
    expect(deleteButton).toHaveAttribute('aria-label', 'Delete card');
  });

  it('shows confirmation dialog when delete button is clicked', () => {
    // Mock the confirm dialog
    window.confirm = jest.fn(() => false);

    render(
      <TestWrapper>
        <Card card={mockCard} />
      </TestWrapper>
    );

    const deleteButton = screen.getByTitle('Delete card');
    fireEvent.click(deleteButton);

    expect(window.confirm).toHaveBeenCalledWith('Are you sure you want to delete this card?');
  });

  it('applies dragging styles when isDragging is true', () => {
    const { container } = render(
      <TestWrapper>
        <Card card={mockCard} isDragging={true} />
      </TestWrapper>
    );

    const cardElement = container.firstChild as HTMLElement;
    expect(cardElement).toHaveClass('rotate-2', 'shadow-lg', 'cursor-grabbing');
  });
});