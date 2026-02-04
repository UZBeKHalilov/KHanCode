export interface TestResult {
  testNumber: number;
  description: string;
  input: unknown;
  expected: unknown;
  actual: unknown;
  passed: boolean;
  executionTime: number;
  error?: string;
}
