'use client';

import { useState } from 'react';
import {
  PeriodicTable,
  CategoryLegend,
  ElementDetails,
  ElementDetailsCompact,
} from '@/components/periodic-table';
import { ELEMENTS } from '@/lib/elements-data';
import { useIsMobile } from '@/hooks/use-media-query';
import type { Element, ElementCategory } from '@/types/periodic-table';

// Get Hydrogen as default element
const HYDROGEN = ELEMENTS.find((el) => el.atomicNumber === 1) ?? null;

export default function Home() {
  const [selectedElement, setSelectedElement] = useState<Element | null>(HYDROGEN);
  const [highlightCategory, setHighlightCategory] = useState<ElementCategory | undefined>();
  const isMobile = useIsMobile();

  const handleElementClick = (element: Element) => {
    setSelectedElement(element);
  };

  const handleCategoryClick = (category: ElementCategory) => {
    setHighlightCategory((prev) => (prev === category ? undefined : category));
  };

  const handleCloseDetails = () => {
    setSelectedElement(null);
  };

  return (
    <div className="h-screen bg-background overflow-hidden flex flex-col">
      {/* Main Layout - Table on left, Details on right (desktop) */}
      <div className="flex flex-row flex-1 min-h-0">
        {/* Left Side - Periodic Table */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Periodic Table Area */}
          <div className="flex-1 pt-12">
            <PeriodicTable
              elements={ELEMENTS}
              onElementClick={handleElementClick}
              highlightCategory={highlightCategory}
            />
          </div>
        </div>

        {/* Right Side - Element Details Panel (Desktop) */}
        {!isMobile && (
          <aside className="w-82 flex-shrink-0 border-l bg-card overflow-hidden">
            <ElementDetails
              element={selectedElement}
              isOpen={!!selectedElement}
              onClose={handleCloseDetails}
              showFunFacts={true}
            />
          </aside>
        )}
      </div>
      {/* Category Legend - Sticky Bottom */}
      <div className="flex-shrink-0">
        <CategoryLegend
          onCategoryClick={handleCategoryClick}
          activeCategory={highlightCategory}
        />
      </div>

      {/* Mobile Element Details - Fixed Bottom Sheet */}
      {isMobile && selectedElement && (
        <div className="fixed bottom-0 left-0 right-0 z-50 animate-in slide-in-from-bottom">
          <div className="bg-background border-t shadow-lg p-4">
            <ElementDetailsCompact element={selectedElement} />
            <button
              onClick={handleCloseDetails}
              className="w-full mt-3 py-2 text-sm text-muted-foreground hover:text-foreground border rounded-md transition-colors"
            >
              Tap to close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
