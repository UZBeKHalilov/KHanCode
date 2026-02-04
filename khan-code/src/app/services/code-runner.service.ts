import { Injectable } from '@angular/core';
import { TestResult } from '../models/test-result.model';
import { TestCase } from '../models/algorithm.model';

@Injectable({
  providedIn: 'root'
})
export class CodeRunnerService {
  private readonly TIMEOUT_MS = 5000;

  async runCode(code: string, testCases: TestCase[]): Promise<TestResult[]> {
    const results: TestResult[] = [];

    for (let i = 0; i < testCases.length; i++) {
      const testCase = testCases[i];
      const startTime = performance.now();
      
      try {
        const result = await this.executeTest(code, testCase);
        const executionTime = performance.now() - startTime;
        
        results.push({
          testNumber: i + 1,
          description: testCase.description,
          input: testCase.input,
          expected: testCase.expected,
          actual: result,
          passed: this.deepEqual(result, testCase.expected),
          executionTime
        });
      } catch (error) {
        const executionTime = performance.now() - startTime;
        results.push({
          testNumber: i + 1,
          description: testCase.description,
          input: testCase.input,
          expected: testCase.expected,
          actual: null,
          passed: false,
          executionTime,
          error: error instanceof Error ? error.message : String(error)
        });
      }
    }

    return results;
  }

  private async executeTest(code: string, testCase: TestCase): Promise<unknown> {
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('Execution timeout (5 seconds)'));
      }, this.TIMEOUT_MS);

      try {
        // Create a safe execution context
        const wrappedCode = `
          ${code}
          return (function() {
            ${this.generateTestExecution(testCase)}
          })();
        `;

        const func = new Function(wrappedCode);
        const result = func();
        
        clearTimeout(timeout);
        resolve(result);
      } catch (error) {
        clearTimeout(timeout);
        reject(error);
      }
    });
  }

  private generateTestExecution(testCase: TestCase): string {
    const input = testCase.input as Record<string, unknown>;

    // Handle different test case formats
    if (input['method']) {
      // Single method call
      const className = this.extractClassName(input);
      const method = input['method'] as string;
      const args = this.getMethodArgs(input);
      
      return `
        const instance = new ${className}();
        const arr = ${JSON.stringify(input['arr'] || [])};
        return instance.${method}(${args.map(a => JSON.stringify(a)).join(', ')});
      `;
    } else if (input['operations']) {
      // Multiple operations
      const operations = input['operations'] as unknown[];
      return this.generateOperationsExecution(operations);
    } else if (input['arr'] && !input['method']) {
      // Direct array operation (e.g., radix sort)
      return `
        const instance = new RadixSort();
        const arr = ${JSON.stringify(input['arr'])};
        return instance.radixSort(arr);
      `;
    } else if (input['grid'] && input['start'] && input['goal']) {
      // A* pathfinding
      return `
        const instance = new AStar();
        return instance.aStar(
          ${JSON.stringify(input['grid'])},
          ${JSON.stringify(input['start'])},
          ${JSON.stringify(input['goal'])}
        );
      `;
    }

    return 'return null;';
  }

  private extractClassName(input: Record<string, unknown>): string {
    const method = input['method'] as string;
    
    // Map methods to class names
    const classMap: { [key: string]: string } = {
      'access': 'ArrayOps',
      'insertAt': 'ArrayOps',
      'deleteAt': 'ArrayOps',
      'factorial': 'Recursion',
      'fibonacci': 'Recursion',
      'sumDigits': 'Recursion',
      'power': 'Recursion',
      'bubbleSort': 'Sorting',
      'selectionSort': 'Sorting',
      'insertionSort': 'Sorting',
      'quickSort': 'Sorting',
      'mergeSort': 'Sorting',
      'linearSearch': 'Searching',
      'binarySearch': 'Searching'
    };

    return classMap[method] || 'Unknown';
  }

  private getMethodArgs(input: Record<string, unknown>): unknown[] {
    const method = input['method'] as string;
    const args: unknown[] = [];

    if (input['arr'] !== undefined) args.push(input['arr']);
    if (input['index'] !== undefined) args.push(input['index']);
    if (input['value'] !== undefined) args.push(input['value']);
    if (input['n'] !== undefined) args.push(input['n']);
    if (input['base'] !== undefined) args.push(input['base']);
    if (input['exp'] !== undefined) args.push(input['exp']);
    if (input['target'] !== undefined) args.push(input['target']);

    return args;
  }

  private generateOperationsExecution(operations: unknown[]): string {
    // Determine class name from operations
    const className = this.guessClassName(operations);
    
    let code = `const instance = new ${className}();\n`;
    let lastResult = null;

    for (let i = 0; i < operations.length; i++) {
      const op = operations[i];
      
      if (typeof op === 'string') {
        // Method name
        const args = [];
        let j = i + 1;
        
        // Collect arguments until next method name
        while (j < operations.length && typeof operations[j] !== 'string') {
          args.push(operations[j]);
          j++;
        }
        
        const argsStr = args.map(a => JSON.stringify(a)).join(', ');
        code += `const result${i} = instance.${op}(${argsStr});\n`;
        lastResult = `result${i}`;
        
        i = j - 1; // Skip processed arguments
      }
    }

    code += `return ${lastResult};`;
    return code;
  }

  private guessClassName(operations: unknown[]): string {
    const firstOp = operations[0];
    if (typeof firstOp === 'string') {
      const opMap: { [key: string]: string } = {
        'insertHead': 'LinkedList',
        'insertTail': 'LinkedList',
        'delete': 'LinkedList',
        'traverse': 'LinkedList',
        'insert': 'DoublyLinkedList',
        'deleteNode': 'DoublyLinkedList',
        'traverseForward': 'DoublyLinkedList',
        'traverseBackward': 'DoublyLinkedList',
        'push': 'Stack',
        'pop': 'Stack',
        'peek': 'Stack',
        'enqueue': 'Queue',
        'dequeue': 'Queue',
        'front': 'Queue',
        'inorderTraversal': 'BinaryTree',
        'preorderTraversal': 'BinaryTree',
        'postorderTraversal': 'BinaryTree',
        'getHeight': 'BinaryTree',
        'search': 'BST',
        'findMin': 'BST',
        'findMax': 'BST',
        'addVertex': 'Graph',
        'addEdge': 'Graph',
        'getNeighbors': 'Graph',
        'bfs': 'GraphTraversal',
        'dfs': 'GraphTraversal',
        'addWeightedEdge': 'WeightedGraph',
        'getEdgeWeight': 'WeightedGraph',
        'dijkstra': 'Dijkstra'
      };
      return opMap[firstOp] || 'Unknown';
    }
    return 'Unknown';
  }

  private deepEqual(a: unknown, b: unknown): boolean {
    if (a === b) return true;
    if (a == null || b == null) return false;
    if (typeof a !== typeof b) return false;

    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      return a.every((val, index) => this.deepEqual(val, b[index]));
    }

    if (typeof a === 'object' && typeof b === 'object') {
      const aKeys = Object.keys(a as object);
      const bKeys = Object.keys(b as object);
      if (aKeys.length !== bKeys.length) return false;
      return aKeys.every(key => 
        this.deepEqual(
          (a as Record<string, unknown>)[key], 
          (b as Record<string, unknown>)[key]
        )
      );
    }

    return false;
  }
}
