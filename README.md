# KHanCode

An interactive algorithm visualization and practice platform built with Angular 21+. Master data structures and algorithms through hands-on coding combined with beautiful, real-time visualizations.

![KHanCode Algorithm List](https://github.com/user-attachments/assets/2c5d5d71-a10f-4929-aa65-abbb61d539ca)

## 🚀 Features

### 17 Algorithm Challenges

**Core Structures (5 challenges)**
- Array Operations - Access, insert, delete operations
- Linked List - Singly linked list implementation
- Doubly Linked List - Bidirectional traversal
- Stack (LIFO) - Last-In-First-Out data structure
- Queue (FIFO) - First-In-First-Out data structure

**Trees & Recursion (4 challenges)**
- Binary Tree - Tree traversals and height calculation
- Binary Search Tree - Efficient searching and insertion
- Recursion Fundamentals - Factorial, Fibonacci, and more
- Ternary Search Tree - String prefix search

**Sorting & Searching (3 challenges)**
- Sorting Algorithms - Bubble, Selection, Insertion, Quick, Merge
- Searching Algorithms - Linear and Binary Search
- Radix Sort - Non-comparison sorting by digits

**Graphs & Pathfinding (5 challenges)**
- Graph Basics - Adjacency list representation
- Graph Traversal - BFS & DFS implementations
- Weighted Graph - Graphs with weighted edges
- Dijkstra's Algorithm - Shortest path finding
- A* Pathfinding - Grid-based pathfinding with heuristics

### Interactive Learning Experience

✨ **Three-Panel Layout**
- **Left Panel**: Algorithm description, complexity analysis, examples, and hints
- **Middle Panel**: Code editor with syntax highlighting and test runner
- **Right Panel**: Real-time visualization with playback controls

![KHanCode Detail View](https://github.com/user-attachments/assets/f11bf4b0-683a-4ffc-a8da-5d256c660b79)

🎨 **Live Visualizations**
- Canvas-based rendering for all data structures
- Step-by-step animation controls (play, pause, step forward/back)
- Adjustable playback speed (0.25x to 4x)
- Color-coded states (current, comparing, visited, final)

🧪 **Code Execution Engine**
- Run JavaScript code safely in isolated context
- Automated test case validation
- Detailed test results with execution time
- Helpful error messages

💾 **Progress Tracking**
- Auto-save code to localStorage
- Track completion status (0/17 completed)
- Persist across browser sessions
- Export/import progress

🔍 **Smart Filtering**
- Filter by difficulty (Easy, Medium, Hard)
- Filter by category
- Search by algorithm name or description

## 🛠️ Tech Stack

- **Angular 21+** - Latest Angular with standalone components
- **TypeScript** - Strict mode enabled
- **Signals** - Reactive state management
- **Canvas API** - High-performance visualizations
- **SCSS** - Modern styling with custom design system
- **localStorage** - Client-side persistence

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/UZBeKHalilov/KHanCode.git
cd KHanCode/khan-code

# Install dependencies
npm install

# Start development server
npm start
```

The application will be available at `http://localhost:4200`

## 🎯 Usage

### Running a Challenge

1. **Browse Algorithms**: Navigate to the algorithms page to see all 17 challenges
2. **Select Challenge**: Click on any algorithm card to open the detail view
3. **Write Code**: Implement the algorithm in the code editor
4. **Run Tests**: Click "Run Code" to execute your solution against test cases
5. **View Results**: Check test results and visualization
6. **Complete**: All tests passing? The challenge is automatically marked complete!

### Code Editor Shortcuts

- **Run Code**: Execute your solution and run tests
- **Reset**: Restore starter code (clears your saved work)
- Auto-save: Your code is automatically saved to localStorage

### Visualization Controls

- **Play**: Start automatic animation
- **Pause**: Stop animation
- **Step Forward/Back**: Manually control animation steps
- **Speed Slider**: Adjust playback speed (0.25x - 4x)
- **Reset**: Return to initial state

## 📁 Project Structure

```
khan-code/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── algorithm-list/      # Grid of all algorithms
│   │   │   ├── algorithm-detail/    # Three-panel detail view
│   │   │   ├── code-editor/         # Code editing component
│   │   │   ├── test-results/        # Test results display
│   │   │   ├── visualization-canvas/ # Canvas visualization
│   │   │   └── header/              # Navigation header
│   │   ├── services/
│   │   │   ├── algorithm.service.ts # Algorithm data management
│   │   │   ├── code-runner.service.ts # Code execution engine
│   │   │   ├── visualization.service.ts # Animation control
│   │   │   └── storage.service.ts   # localStorage operations
│   │   ├── models/
│   │   │   ├── algorithm.model.ts   # Algorithm interfaces
│   │   │   ├── test-result.model.ts # Test result types
│   │   │   └── visualization-state.model.ts # Viz state
│   │   ├── data/
│   │   │   └── algorithms.data.ts   # All 17 algorithms
│   │   └── app.routes.ts            # Application routes
│   ├── styles.scss                   # Global styles
│   └── index.html
├── angular.json
├── package.json
└── README.md
```

## 🎨 Color Scheme

- **Primary**: Blue `#3b82f6` - Interactive elements
- **Easy**: Green `#10b981` - Easy difficulty
- **Medium**: Orange `#f59e0b` - Medium difficulty  
- **Hard**: Red `#ef4444` - Hard difficulty
- **Visited**: Light Blue `#93c5fd` - Visited nodes
- **Current**: Yellow `#fbbf24` - Current operation
- **Background**: Dark `#0f172a` - Main background

## 🧩 Algorithm Examples

### Array Operations
```javascript
class ArrayOps {
  insertAt(arr, index, value) {
    arr.splice(index, 0, value);
    return arr;
  }
}
```

### Linked List
```javascript
class LinkedList {
  insertHead(value) {
    const newNode = new Node(value);
    newNode.next = this.head;
    this.head = newNode;
  }
}
```

### Binary Search
```javascript
binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
```

## 📱 Responsive Design

- **Desktop**: Full three-panel layout (1400px+ max width)
- **Tablet**: Stacked panels with collapsible sections
- **Mobile**: Single column, tabbed interface
- Touch-friendly controls throughout

## 🔧 Development

### Build for Production

```bash
npm run build
```

Output will be in `dist/khan-code/`

### Run Tests

```bash
npm test
```

### Development Server

```bash
npm start
```

Runs with watch mode enabled - changes auto-reload.

## 🎓 Learning Outcomes

By completing these challenges, you will:

- ✅ Master fundamental data structures (arrays, lists, trees, graphs)
- ✅ Understand time and space complexity (Big-O notation)
- ✅ Implement classic algorithms from scratch
- ✅ Visualize how algorithms work step-by-step
- ✅ Practice problem-solving and code optimization
- ✅ Prepare for technical interviews

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Adding New Algorithms

1. Add algorithm data to `algorithms.data.ts`
2. Include starter code, solution, and test cases
3. Define time/space complexity
4. Add visualization type

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by LeetCode and visualgo.net
- Built with Angular and TypeScript
- Visualization powered by HTML5 Canvas
- Color scheme inspired by Tailwind CSS

## 📧 Contact

Project Link: [https://github.com/UZBeKHalilov/KHanCode](https://github.com/UZBeKHalilov/KHanCode)

---

**Happy Coding! 🎉** Master algorithms through visualization and practice.
