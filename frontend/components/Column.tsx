'use client'

import React, { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { Column as ColumnType } from '@/lib/types';
import { useBoard } from '@/lib/store';
import Card from './Card';

interface ColumnProps {
  column: ColumnType;
}

export default function Column({ column }: ColumnProps) {
  const { addCard, renameColumn } = useBoard();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(column.title);
  const [showAddCard, setShowAddCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');
  const [newCardDetails, setNewCardDetails] = useState('');

  // Set up droppable for the column
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  // Handle column title editing
  const handleTitleSubmit = () => {
    if (editTitle.trim() && editTitle !== column.title) {
      renameColumn(column.id, editTitle.trim());
    }
    setIsEditing(false);
  };

  const handleTitleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTitleSubmit();
    } else if (e.key === 'Escape') {
      setEditTitle(column.title);
      setIsEditing(false);
    }
  };

  // Handle adding new card
  const handleAddCard = () => {
    if (newCardTitle.trim()) {
      addCard(column.id, {
        title: newCardTitle.trim(),
        details: newCardDetails.trim()
      });
      setNewCardTitle('');
      setNewCardDetails('');
      setShowAddCard(false);
    }
  };

  const handleAddCardKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleAddCard();
    } else if (e.key === 'Escape') {
      setNewCardTitle('');
      setNewCardDetails('');
      setShowAddCard(false);
    }
  };

  return (
    <div 
      ref={setNodeRef}
      className={`
        bg-gray-50 rounded-xl p-4 min-h-[500px] w-80 flex flex-col transition-all duration-200
        ${isOver ? 'bg-blue-50 border-2 border-dashed border-[#209dd7]' : 'border-2 border-transparent'}
      `}
    >
      {/* Column Header */}
      <div className="mb-4">
        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleTitleSubmit}
            onKeyDown={handleTitleKeyPress}
            className="w-full text-[#032147] font-bold text-lg bg-transparent border-b-2 border-[#209dd7] focus:outline-none focus:border-[#ecad0a] transition-colors"
            autoFocus
          />
        ) : (
          <div className="flex items-center justify-between">
            <h2 
              onClick={() => setIsEditing(true)}
              className="text-[#032147] font-bold text-lg cursor-pointer hover:text-[#209dd7] transition-colors flex-1"
              title="Click to rename"
            >
              {column.title}
            </h2>
            <span className="bg-[#888888] text-white text-xs rounded-full px-2 py-1 ml-2">
              {column.cards.length}
            </span>
          </div>
        )}
      </div>

      {/* Cards Container */}
      <div className="flex-1 min-h-[200px]">
        {column.cards.map((card) => (
          <Card key={card.id} card={card} />
        ))}
        
        {/* Drop Zone Indicator when empty and during drag over */}
        {column.cards.length === 0 && (
          <div className={`
            flex items-center justify-center h-32 rounded-lg border-2 border-dashed transition-all
            ${isOver 
              ? 'border-[#209dd7] bg-blue-50 text-[#209dd7]' 
              : 'border-gray-300 text-[#888888]'
            }
          `}>
            <p className="text-sm font-medium">
              {isOver ? 'Drop card here' : 'Empty column'}
            </p>
          </div>
        )}
      </div>

      {/* Add Card Section */}
      {showAddCard ? (
        <div className="mt-3 p-3 bg-white rounded-lg border-2 border-[#209dd7] shadow-sm">
          <input
            type="text"
            value={newCardTitle}
            onChange={(e) => setNewCardTitle(e.target.value)}
            onKeyDown={handleAddCardKeyPress}
            placeholder="Card title..."
            className="w-full mb-2 p-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-[#ecad0a] focus:ring-1 focus:ring-[#ecad0a]"
            autoFocus
          />
          <textarea
            value={newCardDetails}
            onChange={(e) => setNewCardDetails(e.target.value)}
            onKeyDown={handleAddCardKeyPress}
            placeholder="Card details (optional)..."
            className="w-full mb-3 p-2 text-xs border border-gray-200 rounded focus:outline-none focus:border-[#ecad0a] focus:ring-1 focus:ring-[#ecad0a] resize-none"
            rows={2}
          />
          <div className="flex gap-2">
            <button
              onClick={handleAddCard}
              className="bg-[#753991] text-white px-3 py-1 rounded text-sm font-medium hover:bg-[#5c2a73] transition-colors"
            >
              Add Card
            </button>
            <button
              onClick={() => {
                setNewCardTitle('');
                setNewCardDetails('');
                setShowAddCard(false);
              }}
              className="text-[#888888] px-3 py-1 rounded text-sm hover:text-[#032147] transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowAddCard(true)}
          className="mt-3 w-full p-3 text-[#888888] hover:text-[#209dd7] hover:bg-white rounded-lg border-2 border-dashed border-gray-300 hover:border-[#209dd7] transition-all duration-200 text-sm font-medium"
        >
          + Add a card
        </button>
      )}
    </div>
  );
}