'use client';

import { cn } from '@/lib/utils';
import { ELEMENTS } from '@/lib/elements-data';
import {
  CATEGORY_COLORS,
  getCategoryDisplayName,
} from '@/lib/periodic-table-utils';
import type { Element, ElementCategory, PeriodicTableGridProps } from '@/types/periodic-table';

const CATEGORY_ORDER: ElementCategory[] = [
  'alkali-metal',
  'alkaline-earth-metal',
  'transition-metal',
  'post-transition-metal',
  'metalloid',
  'non-metal',
  'halogen',
  'noble-gas',
  'lanthanide',
  'actinide',
];

interface ElementsByCategory {
  category: ElementCategory;
  elements: Element[];
}

function groupElementsByCategory(elements: Element[]): ElementsByCategory[] {
  const grouped = new Map<ElementCategory, Element[]>();

  // Initialize with empty arrays in order
  CATEGORY_ORDER.forEach((cat) => grouped.set(cat, []));

  // Group elements
  elements.forEach((element) => {
    const list = grouped.get(element.category);
    if (list) {
      list.push(element);
    }
  });

  // Convert to array, filtering out empty categories
  return CATEGORY_ORDER.map((category) => ({
    category,
    elements: grouped.get(category) || [],
  })).filter((group) => group.elements.length > 0);
}

export function PeriodicTableList({
  elements = ELEMENTS,
  onElementClick,
  highlightCategory,
  disabledElements = [],
}: PeriodicTableGridProps) {
  const groupedElements = groupElementsByCategory(elements);

  return (
    <div className="w-full space-y-2 p-4">
      {groupedElements.map(({ category, elements: categoryElements }) => {
        const colors = CATEGORY_COLORS[category];
        const isHighlighted = highlightCategory === category;

        return (
          <details
            key={category}
            className={cn(
              'group rounded-lg border-2 overflow-hidden',
              colors.border,
              isHighlighted && 'ring-2 ring-yellow-400'
            )}
            open
          >
            <summary
              className={cn(
                'flex items-center gap-3 p-3 cursor-pointer',
                'hover:brightness-95 transition-all',
                colors.bg,
                colors.bgDark,
                colors.text
              )}
            >
              <span className="font-semibold">
                {getCategoryDisplayName(category)}
              </span>
              <span className="text-sm opacity-80">
                ({categoryElements.length} elements)
              </span>
              <span className="ml-auto text-sm opacity-70 group-open:rotate-90 transition-transform">
                ▶
              </span>
            </summary>

            <div className="divide-y divide-border bg-background">
              {categoryElements
                .sort((a, b) => a.atomicNumber - b.atomicNumber)
                .map((element) => {
                  const isDisabled = disabledElements.includes(element.atomicNumber);

                  return (
                    <button
                      key={element.atomicNumber}
                      onClick={() => onElementClick?.(element)}
                      disabled={isDisabled || !onElementClick}
                      className={cn(
                        'w-full flex items-center gap-4 p-3 text-left',
                        'hover:bg-muted/50 transition-colors',
                        isDisabled && 'opacity-50 cursor-not-allowed',
                        !onElementClick && 'cursor-default'
                      )}
                    >
                      {/* Atomic Number */}
                      <span className="w-8 text-right text-sm text-muted-foreground font-mono">
                        {element.atomicNumber}
                      </span>

                      {/* Symbol with category color */}
                      <span
                        className={cn(
                          'w-12 h-12 flex items-center justify-center',
                          'rounded font-bold text-lg',
                          colors.bg,
                          colors.bgDark,
                          colors.text
                        )}
                      >
                        {element.symbol}
                      </span>

                      {/* Name */}
                      <span className="flex-1 font-medium">{element.name}</span>

                      {/* Atomic Mass */}
                      <span className="text-sm text-muted-foreground">
                        {element.atomicMass.toFixed(2)}
                      </span>
                    </button>
                  );
                })}
            </div>
          </details>
        );
      })}
    </div>
  );
}
