export type AlgorithmCategory =
  | 'Core Structures'
  | 'Trees & Recursion'
  | 'Sorting & Searching'
  | 'Graphs & Pathfinding';

export type AlgorithmDifficulty = 'Easy' | 'Medium' | 'Hard';

export type VisualizationType = 'array' | 'list' | 'tree' | 'graph' | 'grid' | 'bars';

export interface TestCase {
  input: unknown;
  expected: unknown;
  description: string;
}

export interface AlgorithmExample {
  input: string;
  output: string;
  explanation: string;
}

export interface Algorithm {
  id: string;
  title: string;
  category: AlgorithmCategory;
  difficulty: AlgorithmDifficulty;
  description: string;
  timeComplexity: string;
  spaceComplexity: string;
  examples: AlgorithmExample[];
  hints: string[];
  starterCode: string;
  solutionCode: string;
  testCases: TestCase[];
  visualizationType: VisualizationType;
}
