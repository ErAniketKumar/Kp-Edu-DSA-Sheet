export const DATA = [
  {
    title: "Arrays & Hashing",
    icon: "#",
    hint: "Hashmaps, Prefix Sum, Index mapping",
    problems: [
      { id: 1, name: "Two Sum", lc: 1, pattern: "Hashmap", difficulty: "easy", why: "The quintessential hashmap problem" },
      { id: 2, name: "Contains Duplicate", lc: 217, pattern: "Hashset", difficulty: "easy", why: "Fundamental tracking of seen elements" },
      { id: 3, name: "Valid Anagram", lc: 242, pattern: "Hashmap", difficulty: "easy", why: "Character frequency counting" },
      { id: 4, name: "Group Anagrams", lc: 49, pattern: "Hashmap (Canonical Form)", difficulty: "medium", why: "Grouping using sorted strings as keys" },
      { id: 5, name: "Top K Frequent Elements", lc: 347, pattern: "Hashmap + Bucket Sort", difficulty: "medium", why: "Frequency map followed by selection" },
      { id: 6, name: "Product of Array Except Self", lc: 238, pattern: "Prefix/Suffix Products", difficulty: "medium", why: "O(n) time with no division" },
      { id: 7, name: "Valid Sudoku", lc: 36, pattern: "Hashset for Rows/Cols/Boxes", difficulty: "medium", why: "Tracking constraints in 3 dimensions" },
      { id: 8, name: "Longest Consecutive Sequence", lc: 128, pattern: "Hashset for Lookups", difficulty: "medium", why: "O(n) solution using set starts" },
      { id: 9, name: "Maximum Subarray", lc: 53, pattern: "Kadane's Algorithm", difficulty: "medium", why: "Classic DP on arrays" },
      { id: 10, name: "Maximum Product Subarray", lc: 152, pattern: "Tracking Min/Max", difficulty: "medium", why: "Handling negatives in subarrays" },
      { id: 11, name: "Find Minimum in Rotated Sorted Array", lc: 153, pattern: "Binary Search", difficulty: "medium", why: "Finding pivot in rotated array" },
      { id: 12, name: "Search in Rotated Sorted Array", lc: 33, pattern: "Modified Binary Search", difficulty: "medium", why: "FAANG favorite" },
      { id: 13, name: "3Sum", lc: 15, pattern: "Two Pointers", difficulty: "medium", why: "Avoiding duplicates in triplet search" },
      { id: 14, name: "Container With Most Water", lc: 11, pattern: "Two Pointers", difficulty: "medium", why: "Greedy two-pointer optimization" },
      { id: 15, name: "First Missing Positive", lc: 41, pattern: "Index as Hashmap", difficulty: "hard", why: "O(1) space hard problem" },
      { id: 16, name: "Next Permutation", lc: 31, pattern: "Two Pointers", difficulty: "medium", why: "Lexicographic ordering logic" }
    ]
  },
  {
    title: "Two Pointers",
    icon: "TP",
    hint: "Opposite ends or slow/fast movement",
    problems: [
      { id: 17, name: "Valid Palindrome", lc: 125, pattern: "Opposite Ends", difficulty: "easy", why: "String cleansing and comparison" },
      { id: 18, name: "Two Sum II (Sorted)", lc: 167, pattern: "Opposite Ends", difficulty: "medium", why: "Classic sorted array optimization" },
      { id: 19, name: "3Sum", lc: 15, pattern: "Fixed + Two Pointers", difficulty: "medium", why: "Key two-pointer application" },
      { id: 20, name: "Container With Most Water", lc: 11, pattern: "Shrinking Window", difficulty: "medium", why: "Classic greedy shrink" },
      { id: 21, name: "Trapping Rain Water", lc: 42, pattern: "Two Pointers / Stack", difficulty: "hard", why: "FAANG favorite; tests multiple concepts" }
    ]
  },
  {
    title: "Sliding Window",
    icon: "SW",
    hint: "Expand right, shrink left when condition breaks",
    problems: [
      { id: 22, name: "Longest Substring Without Repeating Characters", lc: 3, pattern: "Variable Window", difficulty: "medium", why: "Top 5 interview problem" },
      { id: 23, name: "Longest Repeating Character Replacement", lc: 424, pattern: "Variable Window", difficulty: "medium", why: "Tracking max frequency in window" },
      { id: 24, name: "Minimum Window Substring", lc: 76, pattern: "Variable Window", difficulty: "hard", why: "Ultimate test of sliding window" },
      { id: 25, name: "Sliding Window Maximum", lc: 239, pattern: "Deque", difficulty: "hard", why: "Maintaining max in O(1) per step" },
      { id: 26, name: "Permutation in String", lc: 567, pattern: "Fixed Window", difficulty: "medium", why: "Anagram detection in a window" }
    ]
  },
  {
    title: "Stack",
    icon: "ST",
    hint: "LIFO for parsing or monotonic properties",
    problems: [
      { id: 27, name: "Valid Parentheses", lc: 20, pattern: "Stack", difficulty: "easy", why: "Classic stack application" },
      { id: 28, name: "Daily Temperatures", lc: 739, pattern: "Monotonic Stack", difficulty: "medium", why: "Next greater element pattern" },
      { id: 29, name: "Largest Rectangle in Histogram", lc: 84, pattern: "Monotonic Stack", difficulty: "hard", why: "Quintessential hard stack problem" },
      { id: 30, name: "Min Stack", lc: 155, pattern: "Auxiliary Stack", difficulty: "medium", why: "Design problem with constant time getMin" },
      { id: 31, name: "Evaluate Reverse Polish Notation", lc: 150, pattern: "Stack", difficulty: "medium", why: "Postfix expression evaluation" }
    ]
  },
  {
    title: "Binary Search",
    icon: "BS",
    hint: "Search space is often the range of possible answers",
    problems: [
      { id: 32, name: "Binary Search", lc: 704, pattern: "Basic Binary Search", difficulty: "easy", why: "Foundation" },
      { id: 33, name: "Search in Rotated Sorted Array", lc: 33, pattern: "Modified Search", difficulty: "medium", why: "Binary search on rotated array" },
      { id: 34, name: "Find First and Last Position", lc: 34, pattern: "Lower/Upper Bound", difficulty: "medium", why: "Binary search boundaries" },
      { id: 35, name: "Median of Two Sorted Arrays", lc: 4, pattern: "Partitioning", difficulty: "hard", why: "The ultimate binary search problem" },
      { id: 36, name: "Koko Eating Bananas", lc: 875, pattern: "Search on Answer", difficulty: "medium", why: "Binary search on answer pattern" }
    ]
  },
  {
    title: "Linked List",
    icon: "LL",
    hint: "Pointer manipulation. Draw it out!",
    problems: [
      { id: 37, name: "Reverse Linked List", lc: 206, pattern: "Iterative/Recursive", difficulty: "easy", why: "Most fundamental LL operation" },
      { id: 38, name: "Linked List Cycle", lc: 141, pattern: "Fast & Slow Pointers", difficulty: "easy", why: "Floyd's algorithm" },
      { id: 39, name: "Merge Two Sorted Lists", lc: 21, pattern: "Dummy Node", difficulty: "easy", why: "Building lists in order" },
      { id: 40, name: "Merge K Sorted Lists", lc: 23, pattern: "Divide & Conquer / Heap", difficulty: "hard", why: "Tests multiple data structures" },
      { id: 41, name: "Remove Nth Node From End", lc: 19, pattern: "Fast-Slow Gap", difficulty: "medium", why: "One-pass solution" },
      { id: 42, name: "Reorder List", lc: 143, pattern: "Find Mid + Reverse + Merge", difficulty: "medium", why: "Combination of techniques" },
      { id: 43, name: "LRU Cache", lc: 146, pattern: "Hashmap + Doubly Linked List", difficulty: "medium", why: "System design classic" },
      { id: 44, name: "Copy List with Random Pointer", lc: 138, pattern: "Interweaving Nodes", difficulty: "medium", why: "O(1) space deep copy" }
    ]
  },
  {
    title: "Trees",
    icon: "TR",
    hint: "Recursion is non-negotiable. Practice BFS/DFS",
    problems: [
      { id: 45, name: "Maximum Depth of Binary Tree", lc: 104, pattern: "DFS / Recursion", difficulty: "easy", why: "Basic recursion" },
      { id: 46, name: "Same Tree", lc: 100, pattern: "DFS", difficulty: "easy", why: "Simultaneous traversal" },
      { id: 47, name: "Invert Binary Tree", lc: 226, pattern: "DFS", difficulty: "easy", why: "Google famous problem" },
      { id: 48, name: "Binary Tree Level Order Traversal", lc: 102, pattern: "BFS", difficulty: "medium", why: "Foundation of BFS on trees" },
      { id: 49, name: "Subtree of Another Tree", lc: 572, pattern: "DFS + Serialization", difficulty: "easy", why: "Checks understanding of recursion" },
      { id: 50, name: "Validate Binary Search Tree", lc: 98, pattern: "In-order / Min-Max Range", difficulty: "medium", why: "BST property validation" },
      { id: 51, name: "Lowest Common Ancestor of BST", lc: 235, pattern: "BST Property", difficulty: "medium", why: "Using BST structure" },
      { id: 52, name: "Kth Smallest Element in a BST", lc: 230, pattern: "In-order Traversal", difficulty: "medium", why: "Iterative traversal" },
      { id: 53, name: "Construct BT from Preorder and Inorder", lc: 105, pattern: "Recursion", difficulty: "medium", why: "Partitioning arrays" },
      { id: 54, name: "Binary Tree Maximum Path Sum", lc: 124, pattern: "Post-order DFS", difficulty: "hard", why: "Tricky negative handling" },
      { id: 55, name: "Serialize and Deserialize BT", lc: 297, pattern: "BFS/DFS", difficulty: "hard", why: "System design of data format" },
      { id: 56, name: "Implement Trie (Prefix Tree)", lc: 208, pattern: "Trie Nodes", difficulty: "medium", why: "Fundamental implementation" }
    ]
  },
  {
    title: "Heaps / Priority Queues",
    icon: "HP",
    hint: "Used for Top K or K Smallest/Largest problems",
    problems: [
      { id: 57, name: "Top K Frequent Elements", lc: 347, pattern: "Heap / Bucket Sort", difficulty: "medium", why: "Frequency + selection" },
      { id: 58, name: "K Closest Points to Origin", lc: 973, pattern: "Max-Heap", difficulty: "medium", why: "Heap for distance calculation" },
      { id: 59, name: "Merge K Sorted Lists", lc: 23, pattern: "Min-Heap", difficulty: "hard", why: "Heap-based merging" },
      { id: 60, name: "Find Median from Data Stream", lc: 295, pattern: "Two Heaps", difficulty: "hard", why: "Maintaining balance between heaps" },
      { id: 61, name: "Task Scheduler", lc: 621, pattern: "Max-Heap + Queue", difficulty: "medium", why: "CPU scheduling simulation" }
    ]
  },
  {
    title: "Graphs",
    icon: "GR",
    hint: "Master BFS, DFS, and Topological Sort",
    problems: [
      { id: 62, name: "Number of Islands", lc: 200, pattern: "Grid DFS", difficulty: "medium", why: "Classic connected components" },
      { id: 63, name: "Clone Graph", lc: 133, pattern: "DFS + HashMap", difficulty: "medium", why: "Deep copy of graph" },
      { id: 64, name: "Max Area of Island", lc: 695, pattern: "DFS", difficulty: "medium", why: "Extension of Number of Islands" },
      { id: 65, name: "Pacific Atlantic Water Flow", lc: 417, pattern: "Reverse DFS", difficulty: "medium", why: "Multi-source traversal" },
      { id: 66, name: "Course Schedule", lc: 207, pattern: "Topological Sort", difficulty: "medium", why: "Cycle detection in DAG" },
      { id: 67, name: "Course Schedule II", lc: 210, pattern: "Topological Sort", difficulty: "medium", why: "Order of execution" },
      { id: 68, name: "Graph Valid Tree", lc: 261, pattern: "Union-Find / DFS", difficulty: "medium", why: "Tree property checks" },
      { id: 69, name: "Number of Connected Components", lc: 323, pattern: "Union-Find / DFS", difficulty: "medium", why: "Component counting" },
      { id: 70, name: "Rotting Oranges", lc: 994, pattern: "Multi-source BFS", difficulty: "medium", why: "Time-based spread" },
      { id: 71, name: "Word Ladder", lc: 127, pattern: "BFS", difficulty: "hard", why: "Shortest path in word graph" },
      { id: 72, name: "Alien Dictionary", lc: 269, pattern: "Topological Sort", difficulty: "hard", why: "Graph from character comparisons" },
      { id: 73, name: "Critical Connections in a Network", lc: 1192, pattern: "Tarjan's Algorithm", difficulty: "hard", why: "Finding bridges" }
    ]
  },
  {
    title: "Dynamic Programming",
    icon: "DP",
    hint: "Identify subproblems and recurrence relations",
    problems: [
      { id: 74, name: "Climbing Stairs", lc: 70, pattern: "1D DP", difficulty: "easy", why: "Introduction to DP" },
      { id: 75, name: "House Robber", lc: 198, pattern: "1D DP", difficulty: "medium", why: "Decision at each step" },
      { id: 76, name: "Coin Change", lc: 322, pattern: "Unbounded Knapsack", difficulty: "medium", why: "Minimum coins for amount" },
      { id: 77, name: "Longest Increasing Subsequence", lc: 300, pattern: "Patience Sorting / DP", difficulty: "medium", why: "O(n log n) optimization" },
      { id: 78, name: "Longest Common Subsequence", lc: 1143, pattern: "2D DP", difficulty: "medium", why: "Foundation for string DP" },
      { id: 79, name: "Word Break", lc: 139, pattern: "1D DP", difficulty: "medium", why: "String segmentation" },
      { id: 80, name: "Combination Sum IV", lc: 377, pattern: "1D DP", difficulty: "medium", why: "Permutation of combinations" },
      { id: 81, name: "Decode Ways", lc: 91, pattern: "1D DP", difficulty: "medium", why: "Handling single/double digit mapping" },
      { id: 82, name: "Unique Paths", lc: 62, pattern: "2D DP", difficulty: "medium", why: "Grid combinatorics" },
      { id: 83, name: "Jump Game", lc: 55, pattern: "Greedy/DP", difficulty: "medium", why: "Reachability in array" },
      { id: 84, name: "Partition Equal Subset Sum", lc: 416, pattern: "0/1 Knapsack", difficulty: "medium", why: "Subset sum target" },
      { id: 85, name: "Edit Distance", lc: 72, pattern: "2D DP", difficulty: "medium", why: "String transformation" }
    ]
  },
  {
    title: "Backtracking",
    icon: "BT",
    hint: "Explore all paths, then undo (prune when invalid)",
    problems: [
      { id: 86, name: "Subsets", lc: 78, pattern: "Power Set", difficulty: "medium", why: "Generate all combinations" },
      { id: 87, name: "Permutations", lc: 46, pattern: "Swap/Choose", difficulty: "medium", why: "Generate all arrangements" },
      { id: 88, name: "Combination Sum", lc: 39, pattern: "Unbounded Selection", difficulty: "medium", why: "Combinations with repetition" },
      { id: 89, name: "Word Search", lc: 79, pattern: "Grid DFS + Backtracking", difficulty: "medium", why: "Path finding in grid" },
      { id: 90, name: "Palindrome Partitioning", lc: 131, pattern: "Partitioning", difficulty: "medium", why: "Cutting strings into palindromes" },
      { id: 91, name: "N-Queens", lc: 51, pattern: "Constraint Satisfaction", difficulty: "hard", why: "Classic chessboard problem" }
    ]
  },
  {
    title: "Intervals",
    icon: "IN",
    hint: "Sort by start time and merge/compare",
    problems: [
      { id: 92, name: "Merge Intervals", lc: 56, pattern: "Sort + Merge", difficulty: "medium", why: "Overlap merging" },
      { id: 93, name: "Insert Interval", lc: 57, pattern: "Linear Scan", difficulty: "medium", why: "Insert into sorted list" },
      { id: 94, name: "Non-overlapping Intervals", lc: 435, pattern: "Greedy Removal", difficulty: "medium", why: "Minimizing removals" },
      { id: 95, name: "Meeting Rooms II", lc: 253, pattern: "Chronological Order", difficulty: "medium", why: "Minimum rooms required" }
    ]
  },
  {
    title: "Matrix",
    icon: "MX",
    hint: "Boundary traversal and 2D indexing",
    problems: [
      { id: 96, name: "Set Matrix Zeroes", lc: 73, pattern: "In-place Marking", difficulty: "medium", why: "O(1) space approach" },
      { id: 97, name: "Spiral Matrix", lc: 54, pattern: "Boundary Traversal", difficulty: "medium", why: "Handling direction changes" },
      { id: 98, name: "Rotate Image", lc: 48, pattern: "Transpose + Reverse", difficulty: "medium", why: "In-place rotation" }
    ]
  },
  {
    title: "Bit Manipulation",
    icon: "01",
    hint: "XOR tricks and bit masking",
    problems: [
      { id: 99, name: "Single Number", lc: 136, pattern: "XOR", difficulty: "easy", why: "XOR cancellation" },
      { id: 100, name: "Number of 1 Bits", lc: 191, pattern: "Bit Counting", difficulty: "easy", why: "n & (n-1) trick" }
    ]
  }
];

export const PATTERNS = [
  { name: "Arrays & Hashing", concept: "Hashmaps for O(1) lookups", example: "Two Sum, Group Anagrams" },
  { name: "Two Pointers", concept: "Opposite ends or same direction", example: "3Sum, Trapping Rain Water" },
  { name: "Sliding Window", concept: "Expand/shrink window based on condition", example: "Longest Substring, Min Window" },
  { name: "Stack", concept: "LIFO for parsing or monotonic stacks", example: "Valid Parentheses, Daily Temperatures" },
  { name: "Binary Search", concept: "Divide search space", example: "Search Rotated Array, Koko Bananas" },
  { name: "Linked Lists", concept: "Pointer manipulation, fast/slow", example: "Reverse List, LRU Cache" },
  { name: "Trees", concept: "Recursion, BFS, DFS", example: "Level Order, Max Path Sum" },
  { name: "Heaps", concept: "Priority queues for Top K", example: "Top K Frequent, Median Stream" },
  { name: "Graphs", concept: "BFS, DFS, Topological Sort", example: "Number of Islands, Course Schedule" },
  { name: "Dynamic Programming", concept: "Subproblems, tabulation/memoization", example: "Coin Change, LCS" },
  { name: "Backtracking", concept: "Explore all paths, prune invalid", example: "Permutations, N-Queens" },
  { name: "Intervals", concept: "Sort by start, merge", example: "Merge Intervals, Meeting Rooms" }
];

export const LC_SLUGS = {
  1: "two-sum",
  3: "longest-substring-without-repeating-characters",
  4: "median-of-two-sorted-arrays",
  11: "container-with-most-water",
  15: "3sum",
  19: "remove-nth-node-from-end-of-list",
  20: "valid-parentheses",
  21: "merge-two-sorted-lists",
  23: "merge-k-sorted-lists",
  31: "next-permutation",
  33: "search-in-rotated-sorted-array",
  34: "find-first-and-last-position-of-element-in-sorted-array",
  36: "valid-sudoku",
  39: "combination-sum",
  41: "first-missing-positive",
  42: "trapping-rain-water",
  46: "permutations",
  48: "rotate-image",
  49: "group-anagrams",
  51: "n-queens",
  53: "maximum-subarray",
  54: "spiral-matrix",
  55: "jump-game",
  56: "merge-intervals",
  57: "insert-interval",
  62: "unique-paths",
  70: "climbing-stairs",
  72: "edit-distance",
  73: "set-matrix-zeroes",
  76: "minimum-window-substring",
  78: "subsets",
  79: "word-search",
  84: "largest-rectangle-in-histogram",
  91: "decode-ways",
  98: "validate-binary-search-tree",
  100: "same-tree",
  102: "binary-tree-level-order-traversal",
  104: "maximum-depth-of-binary-tree",
  105: "construct-binary-tree-from-preorder-and-inorder-traversal",
  124: "binary-tree-maximum-path-sum",
  125: "valid-palindrome",
  127: "word-ladder",
  128: "longest-consecutive-sequence",
  131: "palindrome-partitioning",
  133: "clone-graph",
  136: "single-number",
  138: "copy-list-with-random-pointer",
  139: "word-break",
  141: "linked-list-cycle",
  143: "reorder-list",
  146: "lru-cache",
  150: "evaluate-reverse-polish-notation",
  152: "maximum-product-subarray",
  153: "find-minimum-in-rotated-sorted-array",
  155: "min-stack",
  167: "two-sum-ii-input-array-is-sorted",
  191: "number-of-1-bits",
  198: "house-robber",
  200: "number-of-islands",
  206: "reverse-linked-list",
  207: "course-schedule",
  208: "implement-trie-prefix-tree",
  210: "course-schedule-ii",
  217: "contains-duplicate",
  226: "invert-binary-tree",
  230: "kth-smallest-element-in-a-bst",
  235: "lowest-common-ancestor-of-a-binary-search-tree",
  238: "product-of-array-except-self",
  239: "sliding-window-maximum",
  242: "valid-anagram",
  253: "meeting-rooms-ii",
  261: "graph-valid-tree",
  269: "alien-dictionary",
  295: "find-median-from-data-stream",
  297: "serialize-and-deserialize-binary-tree",
  300: "longest-increasing-subsequence",
  322: "coin-change",
  323: "number-of-connected-components-in-an-undirected-graph",
  347: "top-k-frequent-elements",
  377: "combination-sum-iv",
  416: "partition-equal-subset-sum",
  417: "pacific-atlantic-water-flow",
  424: "longest-repeating-character-replacement",
  435: "non-overlapping-intervals",
  567: "permutation-in-string",
  572: "subtree-of-another-tree",
  621: "task-scheduler",
  695: "max-area-of-island",
  704: "binary-search",
  739: "daily-temperatures",
  875: "koko-eating-bananas",
  973: "k-closest-points-to-origin",
  994: "rotting-oranges",
  1143: "longest-common-subsequence",
  1192: "critical-connections-in-a-network"
};
