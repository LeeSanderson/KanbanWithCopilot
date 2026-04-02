export interface Card {
  id: string;
  title: string;
  details: string;
}

export interface Column {
  id: string;
  title: string;
  cards: Card[];
}

export interface Board {
  id: string;
  columns: Column[];
}

export type DragEndEvent = {
  active: {
    id: string;
  };
  over: {
    id: string;
  } | null;
};

// Utility types for drag and drop
export type DragItemType = 'card';

export interface DragData {
  type: DragItemType;
  cardId: string;
  sourceColumnId: string;
}