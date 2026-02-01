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
  cellSize = 64,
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

  /**
   * Calculate responsive font sizes based on cell size
   * Maintains proportions relative to default 64px cell
   */
  const scale = cellSize / 64;
  const fontSize = {
    atomicNumber: Math.round(9 * scale),
    atomicMass: Math.round(8 * scale),
    symbol: Math.round(30 * scale),
    name: Math.round(9 * scale),
  };

  const spacing = {
    padding: Math.round(4 * scale),
    paddingSmall: Math.round(6 * scale),
  };

  const iconSize = Math.round(42 * scale);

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
      style={{
        width: `${cellSize}px`,
        height: `${cellSize}px`,
      }}
      className={cn(
        // Base styles - relative for absolute children, centered content
        'relative flex items-center justify-center',
        'transition-all duration-150',
        'rounded-md',

        // Solid category background
        colors.bg,

        // Hover states
        'hover:brightness-110 hover:shadow-lg hover:scale-125 hover:z-50',


        // Selected state
        isSelected && 'ring-2 ring-white/80 brightness-125 outline',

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
      <span
        className={cn('absolute font-medium', colors.text)}
        style={{
          top: `${spacing.padding}px`,
          left: `${spacing.paddingSmall}px`,
          fontSize: `${fontSize.atomicNumber}px`,
        }}
      >
        {atomicNumber}
      </span>

      {/* Atomic Mass - Absolute top-right (only in detailed mode) */}
      {atomicMass && variant === 'detailed' && (
        <span
          className={cn('absolute font-normal opacity-80', colors.text)}
          style={{
            top: `${spacing.padding}px`,
            right: `${spacing.paddingSmall}px`,
            fontSize: `${fontSize.atomicMass}px`,
          }}
        >
          {atomicMass.toFixed(atomicMass < 100 ? 3 : 2)}
        </span>
      )}

      {/* Symbol - Centered in cell */}
      <span
        className={cn('leading-none', colors.text)}
        style={{
          fontSize: `${fontSize.symbol}px`,
        }}
      >
        {symbol}
      </span>

      {/* Name - Absolute bottom, visible */}
      {variant !== 'compact' && (
        <span
          className={cn(
            'absolute bottom-0 left-0 right-0 text-center truncate leading-tight opacity-90',
            colors.text
          )}
          style={{
            fontSize: `${fontSize.name}px`,
            paddingLeft: `${spacing.padding}px`,
            paddingRight: `${spacing.padding}px`,
            paddingBottom: `${spacing.padding}px`,
          }}
        >
          {name}
        </span>
      )}

      {/* Correct checkmark overlay */}
      {isCorrect && (
        <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center rounded-md">
          <Check
            className="text-green-300 drop-shadow"
            style={{
              width: `${iconSize}px`,
              height: `${iconSize}px`,
            }}
          />
        </div>
      )}

      {/* Incorrect X overlay */}
      {isIncorrect && (
        <div className="absolute inset-0 bg-red-500/20 flex items-center justify-center rounded-md">
          <X
            className="text-red-500 drop-shadow"
            style={{
              width: `${iconSize}px`,
              height: `${iconSize}px`,
            }}
          />
        </div>
      )}
    </button>
  );
}
