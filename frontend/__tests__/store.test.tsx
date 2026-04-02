import { render, screen, act } from '@testing-library/react';
import { BoardProvider, useBoard } from '../lib/store';
import { Board, Card } from '../lib/types';

// Test component that uses the board context
const TestComponent = () => {
  const { board, addCard, deleteCard, moveCard, renameColumn, setBoard } = useBoard();

  const handleAddCard = () => {
    addCard('col-1', { title: 'New Card', details: 'New details' });
  };

  const handleDeleteCard = () => {
    deleteCard('card-1');
  };

  const handleMoveCard = () => {
    moveCard('card-1', 'col-2');
  };

  const handleRenameColumn = () => {
    renameColumn('col-1', 'Renamed Column');
  };

  const handleSetBoard = () => {
    const newBoard: Board = {
      id: 'test-board',
      columns: [
        {
          id: 'col-1',
          title: 'Column 1',
          cards: [{ id: 'card-1', title: 'Card 1', details: 'Details 1' }]
        }
      ]
    };
    setBoard(newBoard);
  };

  return (
    <div>
      <div data-testid="board-id">{board.id}</div>
      <div data-testid="columns-count">{board.columns.length}</div>
      {board.columns.map(column => (
        <div key={column.id}>
          <div data-testid={`column-${column.id}-title`}>{column.title}</div>
          <div data-testid={`column-${column.id}-cards-count`}>{column.cards.length}</div>
          {column.cards.map(card => (
            <div key={card.id} data-testid={`card-${card.id}`}>
              {card.title}
            </div>
          ))}
        </div>
      ))}
      <button onClick={handleAddCard} data-testid="add-card">Add Card</button>
      <button onClick={handleDeleteCard} data-testid="delete-card">Delete Card</button>
      <button onClick={handleMoveCard} data-testid="move-card">Move Card</button>
      <button onClick={handleRenameColumn} data-testid="rename-column">Rename Column</button>
      <button onClick={handleSetBoard} data-testid="set-board">Set Board</button>
    </div>
  );
};

describe('BoardProvider and useBoard', () => {
  it('provides initial empty board state', () => {
    render(
      <BoardProvider>
        <TestComponent />
      </BoardProvider>
    );

    expect(screen.getByTestId('board-id')).toHaveTextContent('default-board');
    expect(screen.getByTestId('columns-count')).toHaveTextContent('0');
  });

  it('can set a board with columns and cards', () => {
    render(
      <BoardProvider>
        <TestComponent />
      </BoardProvider>
    );

    act(() => {
      screen.getByTestId('set-board').click();
    });

    expect(screen.getByTestId('board-id')).toHaveTextContent('test-board');
    expect(screen.getByTestId('columns-count')).toHaveTextContent('1');
    expect(screen.getByTestId('column-col-1-title')).toHaveTextContent('Column 1');
    expect(screen.getByTestId('column-col-1-cards-count')).toHaveTextContent('1');
    expect(screen.getByTestId('card-card-1')).toHaveTextContent('Card 1');
  });

  it('can add a card to a column', () => {
    render(
      <BoardProvider>
        <TestComponent />
      </BoardProvider>
    );

    // First set up a board
    act(() => {
      screen.getByTestId('set-board').click();
    });

    // Then add a card
    act(() => {
      screen.getByTestId('add-card').click();
    });

    expect(screen.getByTestId('column-col-1-cards-count')).toHaveTextContent('2');
    expect(screen.getByText('New Card')).toBeInTheDocument();
  });

  it('can delete a card', () => {
    render(
      <BoardProvider>
        <TestComponent />
      </BoardProvider>
    );

    // Set up board with a card
    act(() => {
      screen.getByTestId('set-board').click();
    });

    expect(screen.getByTestId('card-card-1')).toBeInTheDocument();

    // Delete the card
    act(() => {
      screen.getByTestId('delete-card').click();
    });

    expect(screen.queryByTestId('card-card-1')).not.toBeInTheDocument();
    expect(screen.getByTestId('column-col-1-cards-count')).toHaveTextContent('0');
  });

  it('can rename a column', () => {
    render(
      <BoardProvider>
        <TestComponent />
      </BoardProvider>
    );

    // Set up board
    act(() => {
      screen.getByTestId('set-board').click();
    });

    expect(screen.getByTestId('column-col-1-title')).toHaveTextContent('Column 1');

    // Rename column
    act(() => {
      screen.getByTestId('rename-column').click();
    });

    expect(screen.getByTestId('column-col-1-title')).toHaveTextContent('Renamed Column');
  });

  it('throws error when useBoard is used outside BoardProvider', () => {
    // Suppress console.error for this test
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      render(<TestComponent />);
    }).toThrow('useBoard must be used within a BoardProvider');

    consoleSpy.mockRestore();
  });
});