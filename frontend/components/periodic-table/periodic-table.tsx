'use client';

import { useIsMobile } from '@/hooks/use-media-query';
import { PeriodicTableGrid } from './periodic-table-grid';
import { PeriodicTableList } from './periodic-table-list';
import type { PeriodicTableGridProps } from '@/types/periodic-table';

export function PeriodicTable(props: PeriodicTableGridProps) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return <PeriodicTableList {...props} />;
  }

  return <PeriodicTableGrid {...props} />;
}
