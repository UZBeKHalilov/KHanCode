export interface VisualizationNode {
  id: string;
  value: unknown;
  x?: number;
  y?: number;
  left?: string;
  right?: string;
  prev?: string;
  next?: string;
  state?: 'default' | 'current' | 'comparing' | 'visited' | 'final';
}

export interface VisualizationEdge {
  from: string;
  to: string;
  weight?: number;
  state?: 'default' | 'current' | 'visited';
}

export interface VisualizationState {
  nodes: VisualizationNode[];
  edges: VisualizationEdge[];
  currentStep: number;
  totalSteps: number;
  highlights: string[];
  message: string;
}
