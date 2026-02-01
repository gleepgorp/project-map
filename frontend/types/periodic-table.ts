/**
 * Periodic Table Type Definitions
 * For Grade 9 Chemistry Learning Game
 */

export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth-metal'
  | 'transition-metal'
  | 'post-transition-metal'
  | 'metalloid'
  | 'non-metal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide';

export interface Element {
  atomicNumber: number;
  symbol: string;
  name: string;
  category: ElementCategory;
  atomicMass: number;
  group?: number;
  period: number;
  electronConfiguration: string;

  // Grid positioning for periodic table layout
  gridRow: number;
  gridColumn: number;

  // Educational content
  description?: string;
  commonUses?: string[];
  funFact?: string;

  // Game difficulty
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface ElementCellProps {
  // Element Data
  atomicNumber: number;
  symbol: string;
  name: string;
  category: ElementCategory;

  // Visual Customization
  variant?: 'default' | 'compact' | 'detailed';
  cellSize?: number; // Size of the cell in pixels (default: 64)

  // Interaction States
  isSelected?: boolean;
  isDisabled?: boolean;
  isHighlighted?: boolean;
  isCorrect?: boolean;
  isIncorrect?: boolean;

  // Event Handlers
  onClick?: (element: Element) => void;
  onHover?: (element: Element) => void;

  // Game States
  showHint?: boolean;
  locked?: boolean;
}

export interface PeriodicTableGridProps {
  elements: Element[];
  mode?: 'view' | 'game' | 'puzzle';
  onElementClick?: (element: Element) => void;
  highlightCategory?: ElementCategory;
  disabledElements?: number[]; // Array of atomic numbers
}

export interface ElementDetailsProps {
  element: Element | null;
  isOpen: boolean;
  onClose: () => void;
  showFunFacts?: boolean;
}

export interface CategoryLegendProps {
  categories?: ElementCategory[];
  onCategoryClick?: (category: ElementCategory) => void;
  activeCategory?: ElementCategory;
}

export interface GameControlsProps {
  score: number;
  timeRemaining?: number;
  hintsAvailable: number;
  onHintUse: () => void;
  onReset: () => void;
}

export interface GameState {
  score: number;
  hintsRemaining: number;
  timeRemaining: number;
  currentQuestion: Question | null;
  answeredCorrectly: number[];
  answeredIncorrectly: number[];
}

export type QuestionType =
  | 'identify-symbol'
  | 'identify-name'
  | 'identify-category'
  | 'identify-group';

export interface Question {
  id: string;
  type: QuestionType;
  targetElement: Element;
  options?: Element[];
  difficulty: 'easy' | 'medium' | 'hard';
}
