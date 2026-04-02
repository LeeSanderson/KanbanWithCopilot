import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Column from '../components/Column';
import { BoardProvider } from '../lib/store';
import { Column as ColumnType } from '../lib/types';

const mockColumn: ColumnType = {
  id: 'test-column-1',
  title: 'Test Column',
  cards: [
    {
      id: 'card-1',
      title: 'Test Card 1',
      details: 'First test card'
    },
    {
      id: 'card-2',
      title: 'Test Card 2',
      details: 'Second test card'
    }
  ]
};

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <BoardProvider>{children}</BoardProvider>
);

describe('Column Component', () => {
  it('renders column title and card count', () => {
    render(
      <TestWrapper>
        <Column column={mockColumn} />
      </TestWrapper>
    );

    expect(screen.getByText('Test Column')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument(); // card count
  });

  it('renders all cards in the column', () => {
    render(
      <TestWrapper>
        <Column column={mockColumn} />
      </TestWrapper>
    );

    expect(screen.getByText('Test Card 1')).toBeInTheDocument();
    expect(screen.getByText('Test Card 2')).toBeInTheDocument();
    expect(screen.getByText('First test card')).toBeInTheDocument();
    expect(screen.getByText('Second test card')).toBeInTheDocument();
  });

  it('shows empty column message when no cards', () => {
    const emptyColumn: ColumnType = {
      id: 'empty-column',
      title: 'Empty Column',
      cards: []
    };

    render(
      <TestWrapper>
        <Column column={emptyColumn} />
      </TestWrapper>
    );

    expect(screen.getByText('Empty column')).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument(); // card count
  });

  it('can start editing column title', () => {
    render(
      <TestWrapper>
        <Column column={mockColumn} />
      </TestWrapper>
    );

    const titleElement = screen.getByText('Test Column');
    fireEvent.click(titleElement);

    // Should show the input field for editing
    const inputElement = screen.getByDisplayValue('Test Column');
    expect(inputElement).toBeInTheDocument();
    expect(inputElement).toHaveFocus();
    
    // Should be able to type in the input
    fireEvent.change(inputElement, { target: { value: 'New Column Name' } });
    expect(inputElement).toHaveValue('New Column Name');
  });

  it('can cancel column title editing', async () => {
    render(
      <TestWrapper>
        <Column column={mockColumn} />
      </TestWrapper>
    );

    const titleElement = screen.getByText('Test Column');
    fireEvent.click(titleElement);

    const inputElement = screen.getByDisplayValue('Test Column');
    fireEvent.change(inputElement, { target: { value: 'Changed Name' } });
    
    // Cancel with Escape key
    fireEvent.keyDown(inputElement, { key: 'Escape', code: 'Escape' });
    
    // Should return original title
    await waitFor(() => {
      expect(screen.getByText('Test Column')).toBeInTheDocument();
    });
    expect(screen.queryByDisplayValue('Changed Name')).not.toBeInTheDocument();
  });

  it('shows add card form when add button is clicked', () => {
    render(
      <TestWrapper>
        <Column column={mockColumn} />
      </TestWrapper>
    );

    const addButton = screen.getByText('+ Add a card');
    fireEvent.click(addButton);

    expect(screen.getByPlaceholderText('Card title...')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Card details (optional)...')).toBeInTheDocument();
    expect(screen.getByText('Add Card')).toBeInTheDocument();
    expect(screen.getByText('Cancel')).toBeInTheDocument();
  });

  it('can cancel adding a card', () => {
    render(
      <TestWrapper>
        <Column column={mockColumn} />
      </TestWrapper>
    );

    // Open add card form
    const addButton = screen.getByText('+ Add a card');
    fireEvent.click(addButton);

    // Cancel
    const cancelButton = screen.getByText('Cancel');
    fireEvent.click(cancelButton);

    // Form should be hidden
    expect(screen.queryByPlaceholderText('Card title...')).not.toBeInTheDocument();
    expect(screen.getByText('+ Add a card')).toBeInTheDocument();
  });

  it('requires card title to add a card', () => {
    render(
      <TestWrapper>
        <Column column={mockColumn} />
      </TestWrapper>
    );

    // Open add card form
    const addButton = screen.getByText('+ Add a card');
    fireEvent.click(addButton);

    // Try to submit without title
    const addCardButton = screen.getByText('Add Card');
    fireEvent.click(addCardButton);

    // Form should still be visible (no card added)
    expect(screen.getByPlaceholderText('Card title...')).toBeInTheDocument();
  });
});