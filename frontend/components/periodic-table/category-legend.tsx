'use client';

import { cn } from '@/lib/utils';
import {
  CATEGORY_COLORS,
  getCategoryDisplayName,
} from '@/lib/periodic-table-utils';
import type { ElementCategory, CategoryLegendProps } from '@/types/periodic-table';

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

export function CategoryLegend({
  categories = CATEGORY_ORDER,
  onCategoryClick,
  activeCategory,
}: CategoryLegendProps) {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2 justify-center py-3 px-4 border-t bg-muted/30">
      {categories.map((category) => {
        const colors = CATEGORY_COLORS[category];
        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            onClick={() => onCategoryClick?.(category)}
            disabled={!onCategoryClick}
            className={cn(
              'flex items-center gap-1.5 text-sm transition-all',
              onCategoryClick && 'hover:opacity-80 cursor-pointer',
              !onCategoryClick && 'cursor-default',
              isActive && 'font-semibold'
            )}
          >
            {/* Colored circle indicator */}
            <span
              className={cn(
                'w-2.5 h-2.5 rounded-full ring-1 ring-black/10 dark:ring-white/10',
                colors.dot,
                isActive && 'ring-2 ring-primary'
              )}
            />
            {/* Category name */}
            <span
              className={cn(
                'text-muted-foreground whitespace-nowrap',
                isActive && 'text-foreground'
              )}
            >
              {getCategoryDisplayName(category)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
