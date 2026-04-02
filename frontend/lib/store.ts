'use client'

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Board, Card, Column } from './types';

// Actions for the board reducer
type BoardAction =
  | { type: 'ADD_CARD'; columnId: string; card: Omit<Card, 'id'> }
  | { type: 'DELETE_CARD'; cardId: string }
  | { type: 'MOVE_CARD'; cardId: string; targetColumnId: string }
  | { type: 'RENAME_COLUMN'; columnId: string; newTitle: string }
  | { type: 'SET_BOARD'; board: Board };

// Board context type
interface BoardContextType {
  board: Board;
  addCard: (columnId: string, card: Omit<Card, 'id'>) => void;
  deleteCard: (cardId: string) => void;
  moveCard: (cardId: string, targetColumnId: string) => void;
  renameColumn: (columnId: string, newTitle: string) => void;
  setBoard: (board: Board) => void;
}

// Generate unique ID
const generateId = () => Math.random().toString(36).substring(2, 15);

// Board reducer
function boardReducer(state: Board, action: BoardAction): Board {
  switch (action.type) {
    case 'ADD_CARD': {
      const newCard: Card = {
        ...action.card,
        id: generateId(),
      };
      
      return {
        ...state,
        columns: state.columns.map(column =>
          column.id === action.columnId
            ? { ...column, cards: [...column.cards, newCard] }
            : column
        ),
      };
    }

    case 'DELETE_CARD': {
      return {
        ...state,
        columns: state.columns.map(column => ({
          ...column,
          cards: column.cards.filter(card => card.id !== action.cardId),
        })),
      };
    }

    case 'MOVE_CARD': {
      let cardToMove: Card | null = null;
      
      // Remove card from source column
      const columnsAfterRemoval = state.columns.map(column => ({
        ...column,
        cards: column.cards.filter(card => {
          if (card.id === action.cardId) {
            cardToMove = card;
            return false;
          }
          return true;
        }),
      }));
      
      if (!cardToMove) return state;
      
      // Add card to target column
      return {
        ...state,
        columns: columnsAfterRemoval.map(column =>
          column.id === action.targetColumnId
            ? { ...column, cards: [...column.cards, cardToMove!] }
            : column
        ),
      };
    }

    case 'RENAME_COLUMN': {
      return {
        ...state,
        columns: state.columns.map(column =>
          column.id === action.columnId
            ? { ...column, title: action.newTitle }
            : column
        ),
      };
    }

    case 'SET_BOARD': {
      return action.board;
    }

    default:
      return state;
  }
}

// Create context
const BoardContext = createContext<BoardContextType | undefined>(undefined);

// Initial empty board
const initialBoard: Board = {
  id: 'default-board',
  columns: [],
};

// Provider component
interface BoardProviderProps {
  children: ReactNode;
}

export function BoardProvider({ children }: BoardProviderProps) {
  const [board, dispatch] = useReducer(boardReducer, initialBoard);

  const contextValue: BoardContextType = {
    board,
    addCard: (columnId: string, card: Omit<Card, 'id'>) =>
      dispatch({ type: 'ADD_CARD', columnId, card }),
    deleteCard: (cardId: string) =>
      dispatch({ type: 'DELETE_CARD', cardId }),
    moveCard: (cardId: string, targetColumnId: string) =>
      dispatch({ type: 'MOVE_CARD', cardId, targetColumnId }),
    renameColumn: (columnId: string, newTitle: string) =>
      dispatch({ type: 'RENAME_COLUMN', columnId, newTitle }),
    setBoard: (board: Board) =>
      dispatch({ type: 'SET_BOARD', board }),
  };

  return (
    <BoardContext.Provider value={contextValue}>
      {children}
    </BoardContext.Provider>
  );
}

// Hook to use board context
export function useBoard() {
  const context = useContext(BoardContext);
  if (!context) {
    throw new Error('useBoard must be used within a BoardProvider');
  }
  return context;
}