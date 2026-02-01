'use client';

import { cn } from '@/lib/utils';
import {
  getElementColors,
  getCategoryDisplayName,
} from '@/lib/periodic-table-utils';
import type { Element, ElementDetailsProps } from '@/types/periodic-table';

export function ElementDetails({
  element,
  isOpen,
  showFunFacts = true,
}: ElementDetailsProps) {
  if (!element || !isOpen) return null;

  const colors = getElementColors(element.category);

  return (
    <div className="h-full">
      {/* Single padding wrapper for all content */}
      <div className="px-6 pt-14 space-y-4">
        {/* Header with close button */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            {/* Element Title */}
            <h2 className="text-2xl md:text-3xl font-medium">
              {element.name}{' '}
              <span className="text-muted-foreground">
                ({element.symbol})
              </span>
              <sup className="text-lg text-muted-foreground ml-1">
                {element.atomicNumber}
              </sup>
            </h2>

            {/* Category Badge */}
            <div className="flex items-center gap-2 mt-2">
              <span
                className={cn(
                  'w-3 h-3 rounded-full',
                  colors.dot
                )}
              />
              <span className="text-sm text-muted-foreground">
                {getCategoryDisplayName(element.category)}
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        {element.description && (
          <div>
            <p className="text-sm text-foreground">
              {element.description}
            </p>
          </div>
        )}

        {/* Properties */}
        <div className="space-y-2">
          <PropertyRow label="Symbol" value={element.symbol} />
          <PropertyRow
            label="Atomic mass"
            value={`${element.atomicMass} u`}
          />
          {element.electronConfiguration && (
            <PropertyRow
              label="Electron configuration"
              value={element.electronConfiguration}
            />
          )}
          {element.period && (
            <PropertyRow label="Period" value={element.period.toString()} />
          )}
          {element.group && (
            <PropertyRow label="Group" value={element.group.toString()} />
          )}
        </div>

        {/* Common Uses */}
        {element.commonUses && element.commonUses.length > 0 && (
          <div className="pt-4 border-t">
            <h3 className="text-sm font-semibold text-muted-foreground mb-2">
              Common Uses
            </h3>
            <ul className="text-sm space-y-1">
              {element.commonUses.map((use, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                  {use}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Fun Fact */}
        {showFunFacts && element.funFact && (
          <div className="pt-4 border-t">
            <h3 className="text-sm font-semibold text-muted-foreground mb-1">
              Fun Fact
            </h3>
            <p className="text-sm">{element.funFact}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function PropertyRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="text-sm text-muted-foreground">{label}:</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}

// Compact version for mobile or smaller displays
export function ElementDetailsCompact({ element }: { element: Element | null }) {
  if (!element) return null;

  const colors = getElementColors(element.category);

  return (
    <div className="flex items-center gap-4 p-3 bg-card border rounded-lg">
      {/* Large Symbol with category bg */}
      <div
        className={cn(
          'w-14 h-14 flex items-center justify-center rounded-md',
          colors.bg
        )}
      >
        <span className={cn('text-2xl font-bold', colors.text)}>
          {element.symbol}
        </span>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold truncate">{element.name}</h3>
        <p className="text-sm text-muted-foreground">
          Atomic Number: {element.atomicNumber}
        </p>
        <p className="text-sm text-muted-foreground">
          {getCategoryDisplayName(element.category)}
        </p>
      </div>
    </div>
  );
}
