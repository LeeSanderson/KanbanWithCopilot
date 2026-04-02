'use client'

import React, { useEffect } from 'react';
import {
  DndContext,
  DragOverlay,
  DragStartEvent,
  DragEndEvent,
  DragOverEvent,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core';
import { useBoard } from '@/lib/store';
import { generateDummyBoard } from '@/lib/dummy-data';
import { Card as CardType } from '@/lib/types';
import Column from './Column';
import Card from './Card';

export default function Board() {
  const { board, setBoard, moveCard } = useBoard();
  const [activeCard, setActiveCard] = React.useState<CardType | null>(null);

  // Initialize board with dummy data on mount
  useEffect(() => {
    if (board.columns.length === 0) {
      setBoard(generateDummyBoard());
    }
  }, [board.columns.length, setBoard]);

  // Configure sensors for drag and drop
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Allow small movements before drag starts
      },
    })
  );

  // Handle drag start
  const handleDragStart = (event: DragStartEvent) => {
    const activeId = event.active.id as string;
    
    // Find the card being dragged
    const card = board.columns
      .flatMap(col => col.cards)
      .find(card => card.id === activeId);
    
    if (card) {
      setActiveCard(card);
    }
  };

  // Handle drag end
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    setActiveCard(null);

    if (!over || active.id === over.id) {
      return;
    }

    const cardId = active.id as string;
    const overId = over.id as string;

    // Check if we're dropping over a column
    const targetColumn = board.columns.find(col => col.id === overId);
    if (targetColumn) {
      moveCard(cardId, targetColumn.id);
      return;
    }

    // Check if we're dropping over another card
    const targetCard = board.columns
      .flatMap(col => col.cards)
      .find(card => card.id === overId);
    
    if (targetCard) {
      // Find which column contains the target card
      const targetColumn = board.columns.find(col => 
        col.cards.some(card => card.id === overId)
      );
      
      if (targetColumn) {
        moveCard(cardId, targetColumn.id);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[#032147]">
                Kanban Board
              </h1>
              <p className="text-[#888888] mt-1">
                Organize your tasks and boost productivity
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-[#888888]">
                {board.columns.reduce((total, col) => total + col.cards.length, 0)} tasks
              </div>
              <div className="h-8 w-px bg-gray-300"></div>
              <div className="flex space-x-2">
                <div className="w-3 h-3 bg-[#ecad0a] rounded-full"></div>
                <div className="w-3 h-3 bg-[#209dd7] rounded-full"></div>
                <div className="w-3 h-3 bg-[#753991] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Board Content */}
      <main className="max-w-7xl mx-auto p-6">
        {board.columns.length > 0 ? (
          <DndContext
            sensors={sensors}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <div className="flex gap-6 overflow-x-auto pb-6">
              {board.columns.map((column) => (
                <Column key={column.id} column={column} />
              ))}
            </div>
            
            {/* Drag Overlay */}
            <DragOverlay>
              {activeCard ? (
                <Card card={activeCard} isDragging={true} />
              ) : null}
            </DragOverlay>
          </DndContext>
        ) : (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#209dd7] mx-auto mb-4"></div>
              <p className="text-[#888888]">Loading your board...</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}