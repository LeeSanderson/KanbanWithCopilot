'use client'

import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Card as CardType } from '@/lib/types';
import { useBoard } from '@/lib/store';

interface CardProps {
  card: CardType;
  isDragging?: boolean;
}

export default function Card({ card, isDragging = false }: CardProps) {
  const { deleteCard } = useBoard();

  // Set up draggable
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging: isActiveDrag
  } = useDraggable({
    id: card.id,
  });

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this card?')) {
      deleteCard(card.id);
    }
  };

  // Apply transform during drag
  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  return (
    <div
      ref={!isDragging ? setNodeRef : undefined}
      style={isDragging ? undefined : style}
      {...(!isDragging ? listeners : {})}
      {...(!isDragging ? attributes : {})}
      className={`
        bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3 
        cursor-grab active:cursor-grabbing transition-all duration-200
        hover:shadow-md hover:border-[#ecad0a] group
        ${isActiveDrag && !isDragging ? 'opacity-50' : ''}
        ${isDragging ? 'rotate-2 shadow-lg cursor-grabbing' : ''}
      `}
    >
      {/* Card Header */}
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-[#032147] text-sm leading-snug flex-1 pr-2">
          {card.title}
        </h3>
        <button
          onClick={handleDelete}
          className="text-[#888888] hover:text-red-500 transition-colors p-1 -m-1 opacity-0 group-hover:opacity-100"
          title="Delete card"
          aria-label="Delete card"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      {/* Card Details */}
      {card.details && (
        <p className="text-[#888888] text-xs leading-relaxed">
          {card.details}
        </p>
      )}

      {/* Accent line at bottom */}
      <div className="h-0.5 bg-gradient-to-r from-[#ecad0a] to-transparent mt-3 opacity-30"></div>
    </div>
  );
}