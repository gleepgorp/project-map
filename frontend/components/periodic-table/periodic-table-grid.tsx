'use client';

import { LAYOUT_CONFIG } from '@/constants/element-config';
import { ElementCell } from './element-cell';
import { ELEMENTS } from '@/lib/elements-data';
import type { Element, PeriodicTableGridProps } from '@/types/periodic-table';

export function PeriodicTableGrid({
  elements = ELEMENTS,
  onElementClick,
  highlightCategory,
  disabledElements = [],
}: PeriodicTableGridProps) {
  // Separate main table elements from lanthanides/actinides
  const mainTableElements = elements.filter(
    (el) => el.category !== 'lanthanide' && el.category !== 'actinide'
  );
  const lanthanides = elements.filter((el) => el.category === 'lanthanide');
  const actinides = elements.filter((el) => el.category === 'actinide');

  /**
   * Renders an individual element cell in the periodic table grid
   * Positions each element using CSS Grid row/column placement
   * Cell size is controlled by the cellSize CSS variable
   */
  const renderElement = (element: Element) => {
    const isDisabled = disabledElements.includes(element.atomicNumber);
    const isHighlighted = highlightCategory === element.category;

    return (
      <div
        key={element.atomicNumber}
        className="col-start-[var(--grid-column)] row-start-[var(--grid-row)]"
        style={{
          '--grid-column': element.gridColumn,
          '--grid-row': element.gridRow,
        } as React.CSSProperties}
      >
        <ElementCell
          atomicNumber={element.atomicNumber}
          symbol={element.symbol}
          name={element.name}
          category={element.category}
          atomicMass={element.atomicMass}
          isDisabled={isDisabled}
          isHighlighted={isHighlighted}
          onClick={onElementClick ? () => onElementClick(element) : undefined}
          cellSize={LAYOUT_CONFIG.cellSize}
        />
      </div>
    );
  };

  return (
    <div
      className="w-full lg:overflow-hidden overflow-auto"
      style={{
        '--cell-size': `${LAYOUT_CONFIG.cellSize}px`,
        '--cell-gap': `${LAYOUT_CONFIG.cellGap}px`,
        '--section-gap': `${LAYOUT_CONFIG.sectionGap}px`,
      } as React.CSSProperties}
    >
      <div className="inline-block min-w-max p-4">
        {/* Main Periodic Table Grid - 18 columns matching standard periodic table layout */}
        <div
          className="grid"
          style={{
            gap: `var(--cell-gap)`,
            gridTemplateColumns: `repeat(${LAYOUT_CONFIG.columns}, var(--cell-size))`,
            gridTemplateRows: `repeat(${LAYOUT_CONFIG.rows}, auto)`,
          }}
        >
          {mainTableElements.map(renderElement)}
        </div>

        {/* Gap between main table and f-block */}
        <div style={{ height: `var(--section-gap)` }} />

        {/* Lanthanides Row - starts at column 4 (after first 3 columns) */}
        <div
          className="grid"
          style={{
            gap: `var(--cell-gap)`,
            gridTemplateColumns: `repeat(${LAYOUT_CONFIG.columns}, var(--cell-size))`,
          }}
        >
          {lanthanides.map((element, index) => (
            <div
              key={element.atomicNumber}
              className="col-start-[var(--grid-column)]"
              style={{
                '--grid-column': index + 4,
              } as React.CSSProperties}
            >
              <ElementCell
                atomicNumber={element.atomicNumber}
                symbol={element.symbol}
                name={element.name}
                category={element.category}
                atomicMass={element.atomicMass}
                isDisabled={disabledElements.includes(element.atomicNumber)}
                isHighlighted={highlightCategory === element.category}
                onClick={onElementClick ? () => onElementClick(element) : undefined}
                cellSize={LAYOUT_CONFIG.cellSize}
              />
            </div>
          ))}
        </div>

        {/* Actinides Row - starts at column 4 (after first 3 columns) */}
        <div
          className="grid"
          style={{
            gap: `var(--cell-gap)`,
            gridTemplateColumns: `repeat(${LAYOUT_CONFIG.columns}, var(--cell-size))`,
            marginTop: `var(--cell-gap)`,
          }}
        >
          {actinides.map((element, index) => (
            <div
              key={element.atomicNumber}
              className="col-start-[var(--grid-column)]"
              style={{
                '--grid-column': index + 4,
              } as React.CSSProperties}
            >
              <ElementCell
                atomicNumber={element.atomicNumber}
                symbol={element.symbol}
                name={element.name}
                category={element.category}
                atomicMass={element.atomicMass}
                isDisabled={disabledElements.includes(element.atomicNumber)}
                isHighlighted={highlightCategory === element.category}
                onClick={onElementClick ? () => onElementClick(element) : undefined}
                cellSize={LAYOUT_CONFIG.cellSize}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
