'use client';

import { ElementCell } from './element-cell';
import { ELEMENTS } from '@/lib/elements-data';
import type { Element, PeriodicTableGridProps } from '@/types/periodic-table';

export function PeriodicTableGrid({
  elements = ELEMENTS,
  mode = 'view',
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

  const renderElement = (element: Element) => {
    const isDisabled = disabledElements.includes(element.atomicNumber);
    const isHighlighted = highlightCategory === element.category;

    return (
      <div
        key={element.atomicNumber}
        style={{
          gridColumn: element.gridColumn,
          gridRow: element.gridRow,
        }}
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
        />
      </div>
    );
  };

  return (
    <div className="w-full lg:overflow-hidden overflow-auto">
      <div className="inline-block min-w-max p-4">
        {/* Main Periodic Table Grid */}
        <div
          className="grid gap-[2px]"
          style={{
            gridTemplateColumns: 'repeat(18, 64px)',
            gridTemplateRows: 'repeat(7, auto)',
          }}
        >
          {mainTableElements.map(renderElement)}
        </div>

        {/* Gap between main table and f-block */}
        <div className="h-6" />

        {/* Lanthanides Row */}
        <div
          className="grid gap-[2px]"
          style={{
            gridTemplateColumns: 'repeat(18, 64px)',
          }}
        >
          {/* Lanthanide elements - columns 4-17 */}
          {lanthanides.map((element, index) => (
            <div key={element.atomicNumber} style={{ gridColumn: index + 4 }}>
              <ElementCell
                atomicNumber={element.atomicNumber}
                symbol={element.symbol}
                name={element.name}
                category={element.category}
                atomicMass={element.atomicMass}
                isDisabled={disabledElements.includes(element.atomicNumber)}
                isHighlighted={highlightCategory === element.category}
                onClick={onElementClick ? () => onElementClick(element) : undefined}
              />
            </div>
          ))}
        </div>

        {/* Actinides Row */}
        <div
          className="grid gap-[2px] mt-[2px]"
          style={{
            gridTemplateColumns: 'repeat(18, 64px)',
          }}
        >
          {/* Actinide elements - columns 4-17 */}
          {actinides.map((element, index) => (
            <div key={element.atomicNumber} style={{ gridColumn: index + 4 }}>
              <ElementCell
                atomicNumber={element.atomicNumber}
                symbol={element.symbol}
                name={element.name}
                category={element.category}
                atomicMass={element.atomicMass}
                isDisabled={disabledElements.includes(element.atomicNumber)}
                isHighlighted={highlightCategory === element.category}
                onClick={onElementClick ? () => onElementClick(element) : undefined}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
