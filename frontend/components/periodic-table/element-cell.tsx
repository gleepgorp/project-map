'use client';

import { cn } from '@/lib/utils';
import { getElementColors } from '@/lib/periodic-table-utils';
import type { ElementCellProps } from '@/types/periodic-table';
import { Check, X } from 'lucide-react';

export function ElementCell({
  atomicNumber,
  symbol,
  name,
  category,
  atomicMass,
  variant = 'default',
  isSelected = false,
  isDisabled = false,
  isHighlighted = false,
  isCorrect = false,
  isIncorrect = false,
  onClick,
  onHover,
  showHint = false,
  locked = false,
}: ElementCellProps & { atomicMass?: number }) {
  const colors = getElementColors(category);

  const handleClick = () => {
    if (!isDisabled && !locked && onClick) {
      onClick({
        atomicNumber,
        symbol,
        name,
        category,
        atomicMass: atomicMass || 0,
        period: 0,
        gridRow: 0,
        gridColumn: 0,
        electronConfiguration: '',
      });
    }
  };

  const handleMouseEnter = () => {
    if (onHover) {
      onHover({
        atomicNumber,
        symbol,
        name,
        category,
        atomicMass: atomicMass || 0,
        period: 0,
        gridRow: 0,
        gridColumn: 0,
        electronConfiguration: '',
      });
    }
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      disabled={isDisabled}
      className={cn(
        // Base styles - relative for absolute children, centered content
        'relative flex items-center justify-center',
        'transition-all duration-150',
        'rounded-md',
        'w-[64px] h-[64px]',

        // Solid category background
        colors.bg,

        // Hover states
        'hover:brightness-110 hover:shadow-lg',

        // Selected state
        isSelected && 'ring-2 ring-white/80 brightness-125',

        // States
        isDisabled && 'opacity-50 cursor-not-allowed hover:brightness-100',
        isHighlighted && 'ring-2 ring-yellow-400 brightness-110',
        showHint && 'ring-2 ring-yellow-500 animate-pulse',
        locked && 'cursor-not-allowed',

        // Correct/Incorrect states
        isCorrect && 'ring-2 ring-green-400',
        isIncorrect && 'ring-2 ring-red-400 animate-shake'
      )}
    >
      {/* Atomic Number - Absolute top-left, doesn't affect layout */}
      <span className={cn('absolute top-1 left-1.5 font-medium text-[9px]', colors.text)}>
        {atomicNumber}
      </span>

      {/* Atomic Mass - Absolute top-right (only in detailed mode) */}
      {atomicMass && variant === 'detailed' && (
        <span className={cn('absolute top-1 right-1.5 font-normal text-[8px] opacity-80', colors.text)}>
          {atomicMass.toFixed(atomicMass < 100 ? 3 : 2)}
        </span>
      )}

      {/* Symbol - Centered in cell */}
      <span className={cn('leading-none text-3xl', colors.text)}>
        {symbol}
      </span>

      {/* Name - Absolute bottom, visible */}
      {variant !== 'compact' && (
        <span
          className={cn(
            'absolute bottom-1 left-0 right-0 text-center truncate px-1',
            'text-[9px] leading-tight',
            colors.text,
            'opacity-90'
          )}
        >
          {name}
        </span>
      )}

      {/* Correct checkmark overlay */}
      {isCorrect && (
        <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center rounded-md">
          <Check className="h-6 w-6 text-green-300 drop-shadow" />
        </div>
      )}

      {/* Incorrect X overlay */}
      {isIncorrect && (
        <div className="absolute inset-0 bg-red-500/20 flex items-center justify-center rounded-md">
          <X className="h-6 w-6 text-red-300 drop-shadow" />
        </div>
      )}
    </button>
  );
}
