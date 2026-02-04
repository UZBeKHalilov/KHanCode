import { Algorithm } from '../models/algorithm.model';

export const ALGORITHMS: Algorithm[] = [
  // ===== CORE STRUCTURES (5) =====
  {
    id: 'array-operations',
    title: 'Array Operations',
    category: 'Core Structures',
    difficulty: 'Easy',
    description: `Implement common array operations: access by index, insert at position, and delete at position.
    
Arrays are contiguous blocks of memory where each element can be accessed in O(1) time using its index. However, inserting or deleting elements requires shifting other elements, making these operations O(n) in the worst case.`,
    timeComplexity: 'O(1) access, O(n) insert/delete',
    spaceComplexity: 'O(1)',
    examples: [
      {
        input: 'insertAt([1, 2, 3], 1, 5)',
        output: '[1, 5, 2, 3]',
        explanation: 'Insert 5 at index 1, shifting elements right'
      },
      {
        input: 'deleteAt([1, 2, 3, 4], 2)',
        output: '[1, 2, 4]',
        explanation: 'Delete element at index 2, shifting elements left'
      }
    ],
    hints: [
      'Use Array.splice() for insertion and deletion',
      'Remember to handle edge cases like empty arrays and invalid indices',
      'Consider what happens when inserting at the start vs. the end'
    ],
    starterCode: `// Implement array operations
class ArrayOps {
  // Access element at index
  access(arr, index) {
    // Your code here
  }
  
  // Insert value at position
  insertAt(arr, index, value) {
    // Your code here
  }
  
  // Delete element at position
  deleteAt(arr, index) {
    // Your code here
  }
}`,
    solutionCode: `class ArrayOps {
  access(arr, index) {
    if (index < 0 || index >= arr.length) return undefined;
    return arr[index];
  }
  
  insertAt(arr, index, value) {
    if (index < 0 || index > arr.length) return arr;
    arr.splice(index, 0, value);
    return arr;
  }
  
  deleteAt(arr, index) {
    if (index < 0 || index >= arr.length) return arr;
    arr.splice(index, 1);
    return arr;
  }
}`,
    testCases: [
      {
        input: { method: 'access', arr: [1, 2, 3], index: 1 },
        expected: 2,
        description: 'Access middle element'
      },
      {
        input: { method: 'insertAt', arr: [1, 2, 3], index: 1, value: 5 },
        expected: [1, 5, 2, 3],
        description: 'Insert at middle'
      },
      {
        input: { method: 'deleteAt', arr: [1, 2, 3, 4], index: 2 },
        expected: [1, 2, 4],
        description: 'Delete from middle'
      }
    ],
    visualizationType: 'array'
  },
  
  {
    id: 'linked-list',
    title: 'Linked List',
    category: 'Core Structures',
    difficulty: 'Easy',
    description: `Implement a singly linked list where each node contains a value and a pointer to the next node.
    
Linked lists allow efficient insertion and deletion at the head (O(1)), but accessing an element requires traversing from the head (O(n)).`,
    timeComplexity: 'O(1) insert at head, O(n) access/search',
    spaceComplexity: 'O(n)',
    examples: [
      {
        input: 'insertHead(3), insertHead(7), insertHead(1)',
        output: '1 -> 7 -> 3 -> null',
        explanation: 'Elements are inserted at the head'
      }
    ],
    hints: [
      'Each node should have a "value" and "next" property',
      'Keep track of the head pointer',
      'Handle the empty list case'
    ],
    starterCode: `// Implement a singly linked list
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }
  
  insertHead(value) {
    // Your code here
  }
  
  insertTail(value) {
    // Your code here
  }
  
  delete(value) {
    // Your code here
  }
  
  traverse() {
    // Your code here - return array of values
  }
}`,
    solutionCode: `class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }
  
  insertHead(value) {
    const newNode = new Node(value);
    newNode.next = this.head;
    this.head = newNode;
  }
  
  insertTail(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let current = this.head;
    while (current.next) {
      current = current.next;
    }
    current.next = newNode;
  }
  
  delete(value) {
    if (!this.head) return;
    if (this.head.value === value) {
      this.head = this.head.next;
      return;
    }
    let current = this.head;
    while (current.next && current.next.value !== value) {
      current = current.next;
    }
    if (current.next) {
      current.next = current.next.next;
    }
  }
  
  traverse() {
    const result = [];
    let current = this.head;
    while (current) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  }
}`,
    testCases: [
      {
        input: { operations: ['insertHead', 3, 'insertHead', 7, 'traverse'] },
        expected: [7, 3],
        description: 'Insert at head and traverse'
      },
      {
        input: { operations: ['insertTail', 1, 'insertTail', 2, 'traverse'] },
        expected: [1, 2],
        description: 'Insert at tail'
      }
    ],
    visualizationType: 'list'
  },
  
  {
    id: 'doubly-linked-list',
    title: 'Doubly Linked List',
    category: 'Core Structures',
    difficulty: 'Medium',
    description: `Implement a doubly linked list where each node has both next and previous pointers.
    
This allows bidirectional traversal and O(1) deletion when given a node reference.`,
    timeComplexity: 'O(1) insert/delete with node reference, O(n) search',
    spaceComplexity: 'O(n)',
    examples: [
      {
        input: 'insert(1), insert(2), insert(3), traverseBackward()',
        output: '[3, 2, 1]',
        explanation: 'Traverse from tail to head'
      }
    ],
    hints: [
      'Each node needs value, next, and prev properties',
      'Update both next and prev pointers on insertion/deletion',
      'Keep track of both head and tail'
    ],
    starterCode: `// Implement doubly linked list
class DNode {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }
  
  insert(value) {
    // Insert at tail
  }
  
  deleteNode(node) {
    // Delete given node
  }
  
  traverseForward() {
    // Return array from head to tail
  }
  
  traverseBackward() {
    // Return array from tail to head
  }
}`,
    solutionCode: `class DNode {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }
  
  insert(value) {
    const newNode = new DNode(value);
    if (!this.head) {
      this.head = this.tail = newNode;
      return;
    }
    this.tail.next = newNode;
    newNode.prev = this.tail;
    this.tail = newNode;
  }
  
  deleteNode(node) {
    if (!node) return;
    if (node.prev) {
      node.prev.next = node.next;
    } else {
      this.head = node.next;
    }
    if (node.next) {
      node.next.prev = node.prev;
    } else {
      this.tail = node.prev;
    }
  }
  
  traverseForward() {
    const result = [];
    let current = this.head;
    while (current) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  }
  
  traverseBackward() {
    const result = [];
    let current = this.tail;
    while (current) {
      result.push(current.value);
      current = current.prev;
    }
    return result;
  }
}`,
    testCases: [
      {
        input: { operations: ['insert', 1, 'insert', 2, 'insert', 3, 'traverseForward'] },
        expected: [1, 2, 3],
        description: 'Traverse forward'
      },
      {
        input: { operations: ['insert', 1, 'insert', 2, 'insert', 3, 'traverseBackward'] },
        expected: [3, 2, 1],
        description: 'Traverse backward'
      }
    ],
    visualizationType: 'list'
  },
  
  {
    id: 'stack',
    title: 'Stack (LIFO)',
    category: 'Core Structures',
    difficulty: 'Easy',
    description: `Implement a stack data structure following Last-In-First-Out (LIFO) principle.
    
Stacks are used in function call management, undo/redo operations, and expression evaluation.`,
    timeComplexity: 'O(1) for all operations',
    spaceComplexity: 'O(n)',
    examples: [
      {
        input: 'push(1), push(2), push(3), pop(), pop()',
        output: 'Returns 3, then 2. Stack: [1]',
        explanation: 'Most recently added elements are removed first'
      }
    ],
    hints: [
      'Use an array with push() and pop()',
      'Track the top element',
      'Check for empty stack before popping'
    ],
    starterCode: `// Implement a stack
class Stack {
  constructor() {
    this.items = [];
  }
  
  push(value) {
    // Add to top
  }
  
  pop() {
    // Remove from top
  }
  
  peek() {
    // View top without removing
  }
  
  isEmpty() {
    // Check if empty
  }
}`,
    solutionCode: `class Stack {
  constructor() {
    this.items = [];
  }
  
  push(value) {
    this.items.push(value);
  }
  
  pop() {
    if (this.isEmpty()) return undefined;
    return this.items.pop();
  }
  
  peek() {
    if (this.isEmpty()) return undefined;
    return this.items[this.items.length - 1];
  }
  
  isEmpty() {
    return this.items.length === 0;
  }
}`,
    testCases: [
      {
        input: { operations: ['push', 1, 'push', 2, 'pop'] },
        expected: 2,
        description: 'Push and pop'
      },
      {
        input: { operations: ['push', 5, 'peek'] },
        expected: 5,
        description: 'Peek at top'
      }
    ],
    visualizationType: 'array'
  },
  
  {
    id: 'queue',
    title: 'Queue (FIFO)',
    category: 'Core Structures',
    difficulty: 'Easy',
    description: `Implement a queue data structure following First-In-First-Out (FIFO) principle.
    
Queues are used in task scheduling, request handling, and breadth-first search.`,
    timeComplexity: 'O(1) for all operations',
    spaceComplexity: 'O(n)',
    examples: [
      {
        input: 'enqueue(1), enqueue(2), dequeue(), enqueue(3)',
        output: 'Returns 1. Queue: [2, 3]',
        explanation: 'First element added is first to be removed'
      }
    ],
    hints: [
      'Use an array with push() for enqueue',
      'Use shift() for dequeue (or optimize with front pointer)',
      'Track front and rear positions'
    ],
    starterCode: `// Implement a queue
class Queue {
  constructor() {
    this.items = [];
  }
  
  enqueue(value) {
    // Add to rear
  }
  
  dequeue() {
    // Remove from front
  }
  
  front() {
    // View front without removing
  }
  
  isEmpty() {
    // Check if empty
  }
}`,
    solutionCode: `class Queue {
  constructor() {
    this.items = [];
  }
  
  enqueue(value) {
    this.items.push(value);
  }
  
  dequeue() {
    if (this.isEmpty()) return undefined;
    return this.items.shift();
  }
  
  front() {
    if (this.isEmpty()) return undefined;
    return this.items[0];
  }
  
  isEmpty() {
    return this.items.length === 0;
  }
}`,
    testCases: [
      {
        input: { operations: ['enqueue', 1, 'enqueue', 2, 'dequeue'] },
        expected: 1,
        description: 'Enqueue and dequeue'
      },
      {
        input: { operations: ['enqueue', 5, 'front'] },
        expected: 5,
        description: 'View front'
      }
    ],
    visualizationType: 'array'
  },
  
  // ===== TREES & RECURSION (4) =====
  {
    id: 'binary-tree',
    title: 'Binary Tree',
    category: 'Trees & Recursion',
    difficulty: 'Medium',
    description: `Implement a binary tree where each node has at most two children (left and right).
    
Binary trees support three main traversal orders: inorder (left-root-right), preorder (root-left-right), and postorder (left-right-root).`,
    timeComplexity: 'O(n) traversal, O(log n) to O(n) search',
    spaceComplexity: 'O(h) where h is height',
    examples: [
      {
        input: 'Tree: 5 -> (3, 8), inorder traversal',
        output: '[3, 5, 8]',
        explanation: 'Visit left subtree, root, then right subtree'
      }
    ],
    hints: [
      'Use recursion for traversals',
      'Inorder: left, root, right',
      'Track tree height as max depth from root'
    ],
    starterCode: `// Implement binary tree
class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinaryTree {
  constructor() {
    this.root = null;
  }
  
  insert(value) {
    // Insert node (any strategy)
  }
  
  inorderTraversal() {
    // Return array in inorder
  }
  
  preorderTraversal() {
    // Return array in preorder
  }
  
  postorderTraversal() {
    // Return array in postorder
  }
  
  getHeight() {
    // Return height of tree
  }
}`,
    solutionCode: `class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinaryTree {
  constructor() {
    this.root = null;
  }
  
  insert(value) {
    const newNode = new TreeNode(value);
    if (!this.root) {
      this.root = newNode;
      return;
    }
    const queue = [this.root];
    while (queue.length > 0) {
      const current = queue.shift();
      if (!current.left) {
        current.left = newNode;
        return;
      }
      if (!current.right) {
        current.right = newNode;
        return;
      }
      queue.push(current.left);
      queue.push(current.right);
    }
  }
  
  inorderTraversal(node = this.root, result = []) {
    if (node) {
      this.inorderTraversal(node.left, result);
      result.push(node.value);
      this.inorderTraversal(node.right, result);
    }
    return result;
  }
  
  preorderTraversal(node = this.root, result = []) {
    if (node) {
      result.push(node.value);
      this.preorderTraversal(node.left, result);
      this.preorderTraversal(node.right, result);
    }
    return result;
  }
  
  postorderTraversal(node = this.root, result = []) {
    if (node) {
      this.postorderTraversal(node.left, result);
      this.postorderTraversal(node.right, result);
      result.push(node.value);
    }
    return result;
  }
  
  getHeight(node = this.root) {
    if (!node) return 0;
    return 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
  }
}`,
    testCases: [
      {
        input: { operations: ['insert', 5, 'insert', 3, 'insert', 8, 'inorderTraversal'] },
        expected: [3, 5, 8],
        description: 'Inorder traversal'
      }
    ],
    visualizationType: 'tree'
  },
  
  {
    id: 'bst',
    title: 'Binary Search Tree',
    category: 'Trees & Recursion',
    difficulty: 'Medium',
    description: `Implement a Binary Search Tree where left child < parent < right child.
    
BSTs enable efficient searching, insertion, and deletion in O(log n) average case.`,
    timeComplexity: 'O(log n) average, O(n) worst case',
    spaceComplexity: 'O(h) where h is height',
    examples: [
      {
        input: 'insert(5), insert(3), insert(8), search(3)',
        output: 'true',
        explanation: 'BST property maintained, search finds element'
      }
    ],
    hints: [
      'Compare with current node to decide left or right',
      'Use recursion for clean implementation',
      'Handle three deletion cases: no children, one child, two children'
    ],
    starterCode: `// Implement BST
class BSTNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BST {
  constructor() {
    this.root = null;
  }
  
  insert(value) {
    // Insert maintaining BST property
  }
  
  search(value) {
    // Return true if found
  }
  
  findMin() {
    // Find minimum value
  }
  
  findMax() {
    // Find maximum value
  }
}`,
    solutionCode: `class BSTNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BST {
  constructor() {
    this.root = null;
  }
  
  insert(value, node = this.root) {
    if (!this.root) {
      this.root = new BSTNode(value);
      return;
    }
    if (value < node.value) {
      if (!node.left) {
        node.left = new BSTNode(value);
      } else {
        this.insert(value, node.left);
      }
    } else {
      if (!node.right) {
        node.right = new BSTNode(value);
      } else {
        this.insert(value, node.right);
      }
    }
  }
  
  search(value, node = this.root) {
    if (!node) return false;
    if (node.value === value) return true;
    if (value < node.value) return this.search(value, node.left);
    return this.search(value, node.right);
  }
  
  findMin(node = this.root) {
    if (!node) return null;
    while (node.left) {
      node = node.left;
    }
    return node.value;
  }
  
  findMax(node = this.root) {
    if (!node) return null;
    while (node.right) {
      node = node.right;
    }
    return node.value;
  }
}`,
    testCases: [
      {
        input: { operations: ['insert', 5, 'insert', 3, 'insert', 8, 'search', 3] },
        expected: true,
        description: 'Search existing element'
      },
      {
        input: { operations: ['insert', 5, 'insert', 3, 'insert', 8, 'findMin'] },
        expected: 3,
        description: 'Find minimum'
      }
    ],
    visualizationType: 'tree'
  },
  
  {
    id: 'recursion',
    title: 'Recursion Fundamentals',
    category: 'Trees & Recursion',
    difficulty: 'Easy',
    description: `Master recursion by implementing classic recursive algorithms.
    
Recursion involves a function calling itself with a simpler input, combined with a base case to stop the recursion.`,
    timeComplexity: 'Varies by problem: O(n) to O(2^n)',
    spaceComplexity: 'O(n) call stack depth',
    examples: [
      {
        input: 'factorial(5)',
        output: '120',
        explanation: '5 * 4 * 3 * 2 * 1 = 120'
      },
      {
        input: 'fibonacci(6)',
        output: '8',
        explanation: 'Sequence: 0, 1, 1, 2, 3, 5, 8'
      }
    ],
    hints: [
      'Always define a base case first',
      'Make sure recursive call moves toward base case',
      'Visualize the call stack to understand execution'
    ],
    starterCode: `// Implement recursive functions
class Recursion {
  factorial(n) {
    // Calculate n!
  }
  
  fibonacci(n) {
    // Return nth Fibonacci number
  }
  
  sumDigits(n) {
    // Sum all digits of n
  }
  
  power(base, exp) {
    // Calculate base^exp
  }
}`,
    solutionCode: `class Recursion {
  factorial(n) {
    if (n <= 1) return 1;
    return n * this.factorial(n - 1);
  }
  
  fibonacci(n) {
    if (n <= 1) return n;
    return this.fibonacci(n - 1) + this.fibonacci(n - 2);
  }
  
  sumDigits(n) {
    if (n === 0) return 0;
    return (n % 10) + this.sumDigits(Math.floor(n / 10));
  }
  
  power(base, exp) {
    if (exp === 0) return 1;
    return base * this.power(base, exp - 1);
  }
}`,
    testCases: [
      {
        input: { method: 'factorial', n: 5 },
        expected: 120,
        description: 'Calculate factorial'
      },
      {
        input: { method: 'fibonacci', n: 6 },
        expected: 8,
        description: 'Calculate Fibonacci'
      },
      {
        input: { method: 'sumDigits', n: 123 },
        expected: 6,
        description: 'Sum digits'
      }
    ],
    visualizationType: 'array'
  },
  
  {
    id: 'ternary-search-tree',
    title: 'Ternary Search Tree',
    category: 'Trees & Recursion',
    difficulty: 'Hard',
    description: `Implement a Ternary Search Tree for efficient string storage and prefix search.
    
TSTs combine properties of BSTs and tries, with three children per node: less than, equal to, and greater than.`,
    timeComplexity: 'O(m) where m is string length',
    spaceComplexity: 'O(n) where n is total characters',
    examples: [
      {
        input: 'insert("cat"), insert("car"), getWordsWithPrefix("ca")',
        output: '["cat", "car"]',
        explanation: 'Find all words starting with "ca"'
      }
    ],
    hints: [
      'Each node stores one character',
      'Three pointers: left (less), middle (equal), right (greater)',
      'Mark end of words with a flag'
    ],
    starterCode: `// Implement Ternary Search Tree
class TSTNode {
  constructor(char) {
    this.char = char;
    this.left = null;
    this.middle = null;
    this.right = null;
    this.isEndOfWord = false;
  }
}

class TST {
  constructor() {
    this.root = null;
  }
  
  insert(word) {
    // Insert word into TST
  }
  
  search(word) {
    // Return true if word exists
  }
  
  getWordsWithPrefix(prefix) {
    // Return all words with given prefix
  }
}`,
    solutionCode: `class TSTNode {
  constructor(char) {
    this.char = char;
    this.left = null;
    this.middle = null;
    this.right = null;
    this.isEndOfWord = false;
  }
}

class TST {
  constructor() {
    this.root = null;
  }
  
  insert(word, index = 0, node = this.root) {
    const char = word[index];
    if (!node) {
      node = new TSTNode(char);
      if (!this.root) this.root = node;
    }
    
    if (char < node.char) {
      node.left = this.insert(word, index, node.left);
    } else if (char > node.char) {
      node.right = this.insert(word, index, node.right);
    } else {
      if (index < word.length - 1) {
        node.middle = this.insert(word, index + 1, node.middle);
      } else {
        node.isEndOfWord = true;
      }
    }
    return node;
  }
  
  search(word, index = 0, node = this.root) {
    if (!node) return false;
    const char = word[index];
    if (char < node.char) return this.search(word, index, node.left);
    if (char > node.char) return this.search(word, index, node.right);
    if (index === word.length - 1) return node.isEndOfWord;
    return this.search(word, index + 1, node.middle);
  }
  
  getWordsWithPrefix(prefix) {
    const results = [];
    const node = this._findNode(prefix, 0, this.root);
    if (node) {
      if (node.isEndOfWord) results.push(prefix);
      this._collectWords(node.middle, prefix, results);
    }
    return results;
  }
  
  _findNode(str, index, node) {
    if (!node) return null;
    const char = str[index];
    if (char < node.char) return this._findNode(str, index, node.left);
    if (char > node.char) return this._findNode(str, index, node.right);
    if (index === str.length - 1) return node;
    return this._findNode(str, index + 1, node.middle);
  }
  
  _collectWords(node, prefix, results) {
    if (!node) return;
    this._collectWords(node.left, prefix, results);
    const currentPrefix = prefix + node.char;
    if (node.isEndOfWord) results.push(currentPrefix);
    this._collectWords(node.middle, currentPrefix, results);
    this._collectWords(node.right, prefix, results);
  }
}`,
    testCases: [
      {
        input: { operations: ['insert', 'cat', 'insert', 'car', 'search', 'cat'] },
        expected: true,
        description: 'Insert and search'
      }
    ],
    visualizationType: 'tree'
  },
  
  // ===== SORTING & SEARCHING (3) =====
  {
    id: 'sorting-algorithms',
    title: 'Sorting Algorithms',
    category: 'Sorting & Searching',
    difficulty: 'Medium',
    description: `Implement and compare five fundamental sorting algorithms: Bubble Sort, Selection Sort, Insertion Sort, Quick Sort, and Merge Sort.
    
Each algorithm has different time complexity and use cases. Understanding these differences is crucial for algorithm selection.`,
    timeComplexity: 'O(n²) for bubble/selection/insertion, O(n log n) for quick/merge',
    spaceComplexity: 'O(1) for bubble/selection/insertion, O(log n) to O(n) for quick/merge',
    examples: [
      {
        input: 'bubbleSort([3, 1, 4, 1, 5])',
        output: '[1, 1, 3, 4, 5]',
        explanation: 'Repeatedly swap adjacent elements if out of order'
      }
    ],
    hints: [
      'Bubble: Compare and swap adjacent elements',
      'Selection: Find minimum and place at beginning',
      'Quick: Choose pivot, partition, recurse',
      'Merge: Divide in half, sort, merge'
    ],
    starterCode: `// Implement sorting algorithms
class Sorting {
  bubbleSort(arr) {
    // Bubble sort implementation
  }
  
  selectionSort(arr) {
    // Selection sort implementation
  }
  
  insertionSort(arr) {
    // Insertion sort implementation
  }
  
  quickSort(arr) {
    // Quick sort implementation
  }
  
  mergeSort(arr) {
    // Merge sort implementation
  }
}`,
    solutionCode: `class Sorting {
  bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        }
      }
    }
    return arr;
  }
  
  selectionSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        if (arr[j] < arr[minIdx]) {
          minIdx = j;
        }
      }
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
    return arr;
  }
  
  insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i];
      let j = i - 1;
      while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        j--;
      }
      arr[j + 1] = key;
    }
    return arr;
  }
  
  quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
      const pi = this._partition(arr, low, high);
      this.quickSort(arr, low, pi - 1);
      this.quickSort(arr, pi + 1, high);
    }
    return arr;
  }
  
  _partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
  }
  
  mergeSort(arr) {
    if (arr.length <= 1) return arr;
    const mid = Math.floor(arr.length / 2);
    const left = this.mergeSort(arr.slice(0, mid));
    const right = this.mergeSort(arr.slice(mid));
    return this._merge(left, right);
  }
  
  _merge(left, right) {
    const result = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
      if (left[i] < right[j]) {
        result.push(left[i++]);
      } else {
        result.push(right[j++]);
      }
    }
    return result.concat(left.slice(i)).concat(right.slice(j));
  }
}`,
    testCases: [
      {
        input: { method: 'bubbleSort', arr: [3, 1, 4, 1, 5] },
        expected: [1, 1, 3, 4, 5],
        description: 'Bubble sort'
      },
      {
        input: { method: 'quickSort', arr: [3, 1, 4, 1, 5] },
        expected: [1, 1, 3, 4, 5],
        description: 'Quick sort'
      }
    ],
    visualizationType: 'bars'
  },
  
  {
    id: 'searching-algorithms',
    title: 'Searching Algorithms',
    category: 'Sorting & Searching',
    difficulty: 'Easy',
    description: `Implement Linear Search and Binary Search to find elements in arrays.
    
Linear search checks each element sequentially (O(n)), while binary search requires a sorted array but runs in O(log n).`,
    timeComplexity: 'O(n) linear, O(log n) binary',
    spaceComplexity: 'O(1)',
    examples: [
      {
        input: 'binarySearch([1, 3, 5, 7, 9], 5)',
        output: '2',
        explanation: 'Element 5 found at index 2'
      }
    ],
    hints: [
      'Linear: Check each element from start to end',
      'Binary: Compare with middle element, eliminate half',
      'Binary search requires sorted array'
    ],
    starterCode: `// Implement searching algorithms
class Searching {
  linearSearch(arr, target) {
    // Find target using linear search
  }
  
  binarySearch(arr, target) {
    // Find target using binary search
  }
}`,
    solutionCode: `class Searching {
  linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === target) return i;
    }
    return -1;
  }
  
  binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      if (arr[mid] === target) return mid;
      if (arr[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    return -1;
  }
}`,
    testCases: [
      {
        input: { method: 'linearSearch', arr: [3, 1, 4, 1, 5], target: 4 },
        expected: 2,
        description: 'Linear search'
      },
      {
        input: { method: 'binarySearch', arr: [1, 3, 5, 7, 9], target: 5 },
        expected: 2,
        description: 'Binary search'
      }
    ],
    visualizationType: 'array'
  },
  
  {
    id: 'radix-sort',
    title: 'Radix Sort',
    category: 'Sorting & Searching',
    difficulty: 'Hard',
    description: `Implement Radix Sort, a non-comparison sorting algorithm that sorts integers by processing individual digits.
    
Radix sort distributes elements into buckets based on each digit's value, from least to most significant.`,
    timeComplexity: 'O(d * (n + k)) where d is digit count, k is radix',
    spaceComplexity: 'O(n + k)',
    examples: [
      {
        input: 'radixSort([170, 45, 75, 90, 802, 24, 2, 66])',
        output: '[2, 24, 45, 66, 75, 90, 170, 802]',
        explanation: 'Sorted by processing each digit position'
      }
    ],
    hints: [
      'Start with least significant digit (ones place)',
      'Use counting sort as subroutine for each digit',
      'Process all digit positions from right to left'
    ],
    starterCode: `// Implement radix sort
class RadixSort {
  radixSort(arr, base = 10) {
    // Implement radix sort
  }
  
  countingSort(arr, exp, base) {
    // Helper: counting sort by digit
  }
}`,
    solutionCode: `class RadixSort {
  radixSort(arr, base = 10) {
    if (arr.length === 0) return arr;
    const max = Math.max(...arr);
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= base) {
      this.countingSort(arr, exp, base);
    }
    return arr;
  }
  
  countingSort(arr, exp, base) {
    const n = arr.length;
    const output = new Array(n);
    const count = new Array(base).fill(0);
    
    for (let i = 0; i < n; i++) {
      const digit = Math.floor(arr[i] / exp) % base;
      count[digit]++;
    }
    
    for (let i = 1; i < base; i++) {
      count[i] += count[i - 1];
    }
    
    for (let i = n - 1; i >= 0; i--) {
      const digit = Math.floor(arr[i] / exp) % base;
      output[count[digit] - 1] = arr[i];
      count[digit]--;
    }
    
    for (let i = 0; i < n; i++) {
      arr[i] = output[i];
    }
  }
}`,
    testCases: [
      {
        input: { arr: [170, 45, 75, 90, 802, 24, 2, 66] },
        expected: [2, 24, 45, 66, 75, 90, 170, 802],
        description: 'Sort integers'
      }
    ],
    visualizationType: 'bars'
  },
  
  // ===== GRAPHS & PATHFINDING (5) =====
  {
    id: 'graph-basics',
    title: 'Graph Basics',
    category: 'Graphs & Pathfinding',
    difficulty: 'Medium',
    description: `Implement a graph using an adjacency list representation.
    
Graphs consist of vertices (nodes) connected by edges. Adjacency lists are space-efficient for sparse graphs.`,
    timeComplexity: 'O(1) add vertex/edge, O(V+E) traversal',
    spaceComplexity: 'O(V + E)',
    examples: [
      {
        input: 'addVertex("A"), addVertex("B"), addEdge("A", "B")',
        output: 'Graph: A -> [B], B -> [A]',
        explanation: 'Undirected graph with edge between A and B'
      }
    ],
    hints: [
      'Use a Map or object to store adjacency lists',
      'Each vertex maps to an array of neighbors',
      'For undirected graphs, add edge in both directions'
    ],
    starterCode: `// Implement graph with adjacency list
class Graph {
  constructor() {
    this.adjacencyList = new Map();
  }
  
  addVertex(vertex) {
    // Add a vertex
  }
  
  addEdge(v1, v2) {
    // Add undirected edge
  }
  
  removeEdge(v1, v2) {
    // Remove edge
  }
  
  getNeighbors(vertex) {
    // Get all neighbors of vertex
  }
}`,
    solutionCode: `class Graph {
  constructor() {
    this.adjacencyList = new Map();
  }
  
  addVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, []);
    }
  }
  
  addEdge(v1, v2) {
    this.addVertex(v1);
    this.addVertex(v2);
    this.adjacencyList.get(v1).push(v2);
    this.adjacencyList.get(v2).push(v1);
  }
  
  removeEdge(v1, v2) {
    if (this.adjacencyList.has(v1)) {
      this.adjacencyList.set(
        v1,
        this.adjacencyList.get(v1).filter(v => v !== v2)
      );
    }
    if (this.adjacencyList.has(v2)) {
      this.adjacencyList.set(
        v2,
        this.adjacencyList.get(v2).filter(v => v !== v1)
      );
    }
  }
  
  getNeighbors(vertex) {
    return this.adjacencyList.get(vertex) || [];
  }
}`,
    testCases: [
      {
        input: { operations: ['addVertex', 'A', 'addVertex', 'B', 'addEdge', 'A', 'B', 'getNeighbors', 'A'] },
        expected: ['B'],
        description: 'Add vertices and edge'
      }
    ],
    visualizationType: 'graph'
  },
  
  {
    id: 'graph-traversal',
    title: 'Graph Traversal (BFS & DFS)',
    category: 'Graphs & Pathfinding',
    difficulty: 'Medium',
    description: `Implement Breadth-First Search (BFS) and Depth-First Search (DFS) for graph traversal.
    
BFS uses a queue and explores level by level. DFS uses a stack (or recursion) and explores as deep as possible before backtracking.`,
    timeComplexity: 'O(V + E) for both',
    spaceComplexity: 'O(V)',
    examples: [
      {
        input: 'Graph: A-B-C-D, bfs("A")',
        output: '["A", "B", "C", "D"]',
        explanation: 'Visit nodes level by level'
      }
    ],
    hints: [
      'BFS: Use queue, mark visited, process neighbors',
      'DFS: Use stack or recursion, mark visited',
      'Track visited nodes to avoid cycles'
    ],
    starterCode: `// Implement BFS and DFS
class GraphTraversal extends Graph {
  bfs(startNode) {
    // Breadth-first search
  }
  
  dfs(startNode) {
    // Depth-first search
  }
}`,
    solutionCode: `class GraphTraversal extends Graph {
  bfs(startNode) {
    if (!this.adjacencyList.has(startNode)) return [];
    
    const visited = new Set();
    const queue = [startNode];
    const result = [];
    visited.add(startNode);
    
    while (queue.length > 0) {
      const vertex = queue.shift();
      result.push(vertex);
      
      for (const neighbor of this.adjacencyList.get(vertex)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
    
    return result;
  }
  
  dfs(startNode) {
    if (!this.adjacencyList.has(startNode)) return [];
    
    const visited = new Set();
    const result = [];
    
    const dfsHelper = (vertex) => {
      visited.add(vertex);
      result.push(vertex);
      
      for (const neighbor of this.adjacencyList.get(vertex)) {
        if (!visited.has(neighbor)) {
          dfsHelper(neighbor);
        }
      }
    };
    
    dfsHelper(startNode);
    return result;
  }
}`,
    testCases: [
      {
        input: { 
          operations: ['addVertex', 'A', 'addVertex', 'B', 'addVertex', 'C', 
                      'addEdge', 'A', 'B', 'addEdge', 'B', 'C', 'bfs', 'A'] 
        },
        expected: ['A', 'B', 'C'],
        description: 'BFS traversal'
      }
    ],
    visualizationType: 'graph'
  },
  
  {
    id: 'weighted-graph',
    title: 'Weighted Graph',
    category: 'Graphs & Pathfinding',
    difficulty: 'Medium',
    description: `Extend the graph implementation to support weighted edges.
    
Weighted graphs assign a cost/distance to each edge, enabling shortest path algorithms.`,
    timeComplexity: 'O(1) add weighted edge, O(1) get weight',
    spaceComplexity: 'O(V + E)',
    examples: [
      {
        input: 'addWeightedEdge("A", "B", 5), getEdgeWeight("A", "B")',
        output: '5',
        explanation: 'Edge from A to B has weight 5'
      }
    ],
    hints: [
      'Store neighbors as objects with { vertex, weight }',
      'Or use a separate Map for edge weights',
      'Update both directions for undirected graphs'
    ],
    starterCode: `// Implement weighted graph
class WeightedGraph {
  constructor() {
    this.adjacencyList = new Map();
  }
  
  addVertex(vertex) {
    // Add vertex
  }
  
  addWeightedEdge(v1, v2, weight) {
    // Add edge with weight
  }
  
  getEdgeWeight(v1, v2) {
    // Get weight of edge
  }
}`,
    solutionCode: `class WeightedGraph {
  constructor() {
    this.adjacencyList = new Map();
  }
  
  addVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, []);
    }
  }
  
  addWeightedEdge(v1, v2, weight) {
    this.addVertex(v1);
    this.addVertex(v2);
    this.adjacencyList.get(v1).push({ vertex: v2, weight });
    this.adjacencyList.get(v2).push({ vertex: v1, weight });
  }
  
  getEdgeWeight(v1, v2) {
    if (!this.adjacencyList.has(v1)) return null;
    const edge = this.adjacencyList.get(v1).find(e => e.vertex === v2);
    return edge ? edge.weight : null;
  }
}`,
    testCases: [
      {
        input: { operations: ['addWeightedEdge', 'A', 'B', 5, 'getEdgeWeight', 'A', 'B'] },
        expected: 5,
        description: 'Add and get weighted edge'
      }
    ],
    visualizationType: 'graph'
  },
  
  {
    id: 'dijkstra',
    title: "Dijkstra's Algorithm",
    category: 'Graphs & Pathfinding',
    difficulty: 'Hard',
    description: `Implement Dijkstra's shortest path algorithm for weighted graphs with non-negative weights.
    
Uses a priority queue to greedily select the next closest unvisited node and updates distances to neighbors.`,
    timeComplexity: 'O((V + E) log V) with min-heap',
    spaceComplexity: 'O(V)',
    examples: [
      {
        input: 'Graph: A--(5)--B--(2)--C, dijkstra(A, C)',
        output: 'Distance: 7, Path: A -> B -> C',
        explanation: 'Shortest path from A to C is through B'
      }
    ],
    hints: [
      'Use priority queue (min-heap) for nodes to visit',
      'Track shortest distances to each node',
      'Update distances when shorter path found (relaxation)',
      'Can use simple array as priority queue for small graphs'
    ],
    starterCode: `// Implement Dijkstra's algorithm
class Dijkstra extends WeightedGraph {
  dijkstra(start, end) {
    // Return shortest distance and path
  }
}`,
    solutionCode: `class Dijkstra extends WeightedGraph {
  dijkstra(start, end) {
    const distances = new Map();
    const previous = new Map();
    const pq = [];
    
    // Initialize
    for (const vertex of this.adjacencyList.keys()) {
      distances.set(vertex, vertex === start ? 0 : Infinity);
      previous.set(vertex, null);
    }
    
    pq.push({ vertex: start, distance: 0 });
    
    while (pq.length > 0) {
      // Simple min extraction (not optimized)
      pq.sort((a, b) => a.distance - b.distance);
      const { vertex: current, distance: currentDist } = pq.shift();
      
      if (current === end) break;
      if (currentDist > distances.get(current)) continue;
      
      for (const { vertex: neighbor, weight } of this.adjacencyList.get(current)) {
        const newDist = currentDist + weight;
        if (newDist < distances.get(neighbor)) {
          distances.set(neighbor, newDist);
          previous.set(neighbor, current);
          pq.push({ vertex: neighbor, distance: newDist });
        }
      }
    }
    
    // Build path
    const path = [];
    let current = end;
    while (current !== null) {
      path.unshift(current);
      current = previous.get(current);
    }
    
    return {
      distance: distances.get(end),
      path: distances.get(end) === Infinity ? [] : path
    };
  }
}`,
    testCases: [
      {
        input: { 
          operations: ['addWeightedEdge', 'A', 'B', 5, 'addWeightedEdge', 'B', 'C', 2, 
                      'addWeightedEdge', 'A', 'C', 10, 'dijkstra', 'A', 'C'] 
        },
        expected: { distance: 7, path: ['A', 'B', 'C'] },
        description: 'Shortest path A to C'
      }
    ],
    visualizationType: 'graph'
  },
  
  {
    id: 'astar',
    title: 'A* Pathfinding',
    category: 'Graphs & Pathfinding',
    difficulty: 'Hard',
    description: `Implement A* pathfinding algorithm for grid-based navigation with obstacles.
    
A* uses both actual distance (g) and estimated distance to goal (h) to find optimal paths efficiently.`,
    timeComplexity: 'O(b^d) where b is branching factor, d is depth',
    spaceComplexity: 'O(b^d)',
    examples: [
      {
        input: 'Grid with obstacles, aStar([0,0], [4,4])',
        output: 'Path: [[0,0], [0,1], [1,1], [2,1], [3,1], [4,2], [4,3], [4,4]]',
        explanation: 'Optimal path avoiding obstacles'
      }
    ],
    hints: [
      'f(n) = g(n) + h(n) where g is actual cost, h is heuristic',
      'Use Manhattan distance for grid: |x1-x2| + |y1-y2|',
      'Maintain open set (to explore) and closed set (explored)',
      'Process neighbors with lowest f score first'
    ],
    starterCode: `// Implement A* pathfinding
class AStar {
  aStar(grid, start, goal) {
    // grid is 2D array: 0 = open, 1 = wall
    // start and goal are [row, col]
    // Return path as array of coordinates
  }
  
  heuristic(pos1, pos2) {
    // Manhattan distance
  }
}`,
    solutionCode: `class AStar {
  aStar(grid, start, goal) {
    const rows = grid.length;
    const cols = grid[0].length;
    const openSet = [{ pos: start, f: 0, g: 0, h: this.heuristic(start, goal) }];
    const closedSet = new Set();
    const cameFrom = new Map();
    
    const key = (pos) => pos[0] + ',' + pos[1];
    
    while (openSet.length > 0) {
      openSet.sort((a, b) => a.f - b.f);
      const current = openSet.shift();
      const currentKey = key(current.pos);
      
      if (current.pos[0] === goal[0] && current.pos[1] === goal[1]) {
        // Reconstruct path
        const path = [current.pos];
        let pos = current.pos;
        while (cameFrom.has(key(pos))) {
          pos = cameFrom.get(key(pos));
          path.unshift(pos);
        }
        return path;
      }
      
      closedSet.add(currentKey);
      
      // Check neighbors (up, down, left, right)
      const neighbors = [
        [current.pos[0] - 1, current.pos[1]],
        [current.pos[0] + 1, current.pos[1]],
        [current.pos[0], current.pos[1] - 1],
        [current.pos[0], current.pos[1] + 1]
      ];
      
      for (const neighbor of neighbors) {
        const [r, c] = neighbor;
        if (r < 0 || r >= rows || c < 0 || c >= cols) continue;
        if (grid[r][c] === 1) continue; // Wall
        if (closedSet.has(key(neighbor))) continue;
        
        const g = current.g + 1;
        const h = this.heuristic(neighbor, goal);
        const f = g + h;
        
        const existingOpen = openSet.find(n => key(n.pos) === key(neighbor));
        if (!existingOpen) {
          openSet.push({ pos: neighbor, f, g, h });
          cameFrom.set(key(neighbor), current.pos);
        } else if (g < existingOpen.g) {
          existingOpen.g = g;
          existingOpen.f = f;
          cameFrom.set(key(neighbor), current.pos);
        }
      }
    }
    
    return []; // No path found
  }
  
  heuristic(pos1, pos2) {
    return Math.abs(pos1[0] - pos2[0]) + Math.abs(pos1[1] - pos2[1]);
  }
}`,
    testCases: [
      {
        input: { 
          grid: [
            [0, 0, 0, 0, 0],
            [0, 1, 1, 1, 0],
            [0, 0, 0, 0, 0],
            [0, 1, 1, 1, 0],
            [0, 0, 0, 0, 0]
          ],
          start: [0, 0],
          goal: [4, 4]
        },
        expected: [[0,0], [0,1], [0,2], [0,3], [0,4], [1,4], [2,4], [3,4], [4,4]],
        description: 'Find path around obstacles'
      }
    ],
    visualizationType: 'grid'
  }
];
