import type { ElementCategory } from '@/types/periodic-table';

/**
 * Color mapping for element categories
 * Design: Solid dark background with lighter text of same hue
 * Based on simplified grouping:
 * - Blue: Metals (alkali, alkaline-earth, transition, post-transition)
 * - Green: Metalloids
 * - Red: Non-metals (reactive non-metals, halogens, noble gases)
 * - Special: Lanthanides (cyan), Actinides (pink)
 */
export const CATEGORY_COLORS: Record<
  ElementCategory,
  {
    // Solid background (darker shade)
    bg: string;
    // Light text color (for on dark bg)
    text: string;
    // For legend dots
    dot: string;
  }
> = {
  // METALS - Blue family
  'alkali-metal': {
    bg: 'bg-blue-800',
    text: 'text-blue-200',
    dot: 'bg-blue-500',
  },
  'alkaline-earth-metal': {
    bg: 'bg-blue-700',
    text: 'text-blue-200',
    dot: 'bg-blue-400',
  },
  'transition-metal': {
    bg: 'bg-amber-800',
    text: 'text-amber-300',
    dot: 'bg-amber-500',
  },
  'post-transition-metal': {
    bg: 'bg-slate-600',
    text: 'text-teal-200',
    dot: 'bg-teal-500',
  },

  // METALLOIDS - Green family
  metalloid: {
    bg: 'bg-green-800',
    text: 'text-green-200',
    dot: 'bg-green-500',
  },

  // NON-METALS - Red family
  'non-metal': {
    bg: 'bg-slate-700',
    text: 'text-slate-300',
    dot: 'bg-slate-500',
  },
  halogen: {
    bg: 'bg-rose-900',
    text: 'text-rose-200',
    dot: 'bg-rose-500',
  },
  'noble-gas': {
    bg: 'bg-red-900',
    text: 'text-red-200',
    dot: 'bg-red-500',
  },

  // RARE EARTHS
  lanthanide: {
    bg: 'bg-cyan-800',
    text: 'text-cyan-200',
    dot: 'bg-cyan-500',
  },
  actinide: {
    bg: 'bg-pink-900',
    text: 'text-pink-200',
    dot: 'bg-pink-500',
  },
};

/**
 * Get display name for category
 */
export const getCategoryDisplayName = (category: ElementCategory): string => {
  const names: Record<ElementCategory, string> = {
    'alkali-metal': 'Alkali Metal',
    'alkaline-earth-metal': 'Alkaline Earth Metal',
    'transition-metal': 'Transition Metal',
    'post-transition-metal': 'Post-transition Metal',
    metalloid: 'Metalloid',
    'non-metal': 'Reactive Nonmetal',
    halogen: 'Halogen',
    'noble-gas': 'Noble Gas',
    lanthanide: 'Lanthanide',
    actinide: 'Actinide',
  };
  return names[category];
};

/**
 * Get element color classes
 */
export const getElementColors = (category: ElementCategory) => {
  return CATEGORY_COLORS[category];
};
