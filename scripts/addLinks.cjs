const fs = require('fs');
const path = require('path');

// Manual mapping for problems whose slug doesn't match simple name-to-slug conversion
// or that are GFG-only
const LINK_MAP = {
  // --- Array ---
  "Two Sum II": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
  "3Sum": "https://leetcode.com/problems/3sum/",
  "Sort Colors": "https://leetcode.com/problems/sort-colors/",
  "Move Zeroes": "https://leetcode.com/problems/move-zeroes/",
  "Container With Most Water": "https://leetcode.com/problems/container-with-most-water/",
  "Trapping Rain Water": "https://leetcode.com/problems/trapping-rain-water/",
  "Maximum Sum Subarray of Size K": "https://www.geeksforgeeks.org/problems/max-sum-subarray-of-size-k5313/1",
  "Max Consecutive ones": "https://leetcode.com/problems/max-consecutive-ones/",
  "Max Consecutive ones III": "https://leetcode.com/problems/max-consecutive-ones-iii/",
  "Subarray Product Less Than K": "https://leetcode.com/problems/subarray-product-less-than-k/",
  "Sliding Window Maximum": "https://leetcode.com/problems/sliding-window-maximum/",
  "Subarray with k distinct integers": "https://leetcode.com/problems/subarrays-with-k-different-integers/",
  "Fruits Into Baskets": "https://leetcode.com/problems/fruit-into-baskets/",
  "Minimum Size Subarray Sum": "https://leetcode.com/problems/minimum-size-subarray-sum/",
  "Subarray Sum Equals K": "https://leetcode.com/problems/subarray-sum-equals-k/",
  "Matrix Block Sum (Running Sum of 2D Array)": "https://leetcode.com/problems/matrix-block-sum/",
  "Product of Array Except Self": "https://leetcode.com/problems/product-of-array-except-self/",
  "Continuous Subarray Sum": "https://leetcode.com/problems/continuous-subarray-sum/",
  "Subarray Sum Divisible by K": "https://leetcode.com/problems/subarray-sums-divisible-by-k/",
  "Find Pivot Index": "https://leetcode.com/problems/find-pivot-index/",

  // --- Strings ---
  "Reverse a String": "https://leetcode.com/problems/reverse-string/",
  "Valid Palindrome": "https://leetcode.com/problems/valid-palindrome/",
  "Valid Palindrome II": "https://leetcode.com/problems/valid-palindrome-ii/",
  "Longest Palindromic Substring": "https://leetcode.com/problems/longest-palindromic-substring/",
  "Palindromic Substrings": "https://leetcode.com/problems/palindromic-substrings/",

  // --- Binary Search ---
  "Binary Search": "https://leetcode.com/problems/binary-search/",
  "Sqrt(x)": "https://leetcode.com/problems/sqrtx/",
  "Search Insert Position": "https://leetcode.com/problems/search-insert-position/",
  "Search in Rotated Sorted Array": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
  "Find Minimum in Rotated Sorted Array": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
  "Find Peak Element": "https://leetcode.com/problems/find-peak-element/",
  "Split Array Largest Sum": "https://leetcode.com/problems/split-array-largest-sum/",
  "Koko Eating Bananas": "https://leetcode.com/problems/koko-eating-bananas/",
  "Capacity To Ship Packages Within D Days": "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
  "Min Speed to Arrive on Time": "https://leetcode.com/problems/minimum-speed-to-arrive-on-time/",
  "Median of a Sorted Matrix": "https://www.geeksforgeeks.org/problems/median-in-a-row-wise-sorted-matrix1527/1",
  "Aggressive cows": "https://www.geeksforgeeks.org/problems/aggressive-cows/0",
  "Min number of days to make m bouquets": "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/",
  "Magnetic Force Between Two Balls": "https://leetcode.com/problems/magnetic-force-between-two-balls/",
  "Allocate Minimum Number of Pages": "https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1",
  "Search a 2D Matrix": "https://leetcode.com/problems/search-a-2d-matrix/",
  "Search a 2D Matrix II": "https://leetcode.com/problems/search-a-2d-matrix-ii/",
  "Kth Smallest Element in Sorted Matrix": "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/",
  "Number of Elements Less Than or Equal to X in Sorted Matrix": "https://www.geeksforgeeks.org/problems/count-of-smaller-or-equal-elements-in-sorted-array/0",
  "Matrix Median": "https://www.geeksforgeeks.org/problems/median-in-a-row-wise-sorted-matrix1527/1",

  // --- Stack ---
  "Next Greater Element I": "https://leetcode.com/problems/next-greater-element-i/",
  "Next Greater Element II": "https://leetcode.com/problems/next-greater-element-ii/",
  "Daily Temperatures": "https://leetcode.com/problems/daily-temperatures/",
  "Online Stock Span": "https://leetcode.com/problems/online-stock-span/",
  "Largest Rectangle in Histogram": "https://leetcode.com/problems/largest-rectangle-in-histogram/",
  "Maximal Rectangle": "https://leetcode.com/problems/maximal-rectangle/",
  "Asteroid Collision": "https://leetcode.com/problems/asteroid-collision/",
  "Basic Calculator I": "https://leetcode.com/problems/basic-calculator/",
  "Basic Calculator II": "https://leetcode.com/problems/basic-calculator-ii/",
  "Evaluate Reverse Polish Notation": "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
  "Decode String": "https://leetcode.com/problems/decode-string/",
  "infix to prefix": "https://www.geeksforgeeks.org/problems/infix-to-prefix-conversion/1",
  "infix to postfix": "https://www.geeksforgeeks.org/problems/infix-to-postfix-1587115620/1",
  "postfix to prefix": "https://www.geeksforgeeks.org/problems/postfix-to-prefix-conversion/1",
  "postfix to infix": "https://www.geeksforgeeks.org/problems/postfix-to-infix-conversion/1",
  "prefix to infix": "https://www.geeksforgeeks.org/problems/prefix-to-infix-conversion/1",
  "prefix to postfix": "https://www.geeksforgeeks.org/problems/prefix-to-postfix-conversion/1",
  "Backspace String Compare": "https://leetcode.com/problems/backspace-string-compare/",
  "Remove All Adjacent Duplicates": "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/",
  "Make the String Great": "https://leetcode.com/problems/make-the-string-great/",
  "Minimum String Length After Removing Substrings": "https://leetcode.com/problems/minimum-string-length-after-removing-substrings/",
  "Valid Parentheses": "https://leetcode.com/problems/valid-parentheses/",
  "Minimum Add to Make Parentheses Valid": "https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/",
  "Longest Valid Parentheses": "https://leetcode.com/problems/longest-valid-parentheses/",
  "Score of Parentheses": "https://leetcode.com/problems/score-of-parentheses/",
  "Min Stack": "https://leetcode.com/problems/min-stack/",
  "Max Stack": "https://leetcode.com/problems/max-stack/",
  "Implement Queue using Stacks": "https://leetcode.com/problems/implement-queue-using-stacks/",
  "Implement Stack using Queues": "https://leetcode.com/problems/implement-stack-using-queues/",
  "Design Stack with Increment Operation": "https://leetcode.com/problems/design-a-stack-with-increment-operation/",

  // --- Linked List ---
  "Search in Linked List": "https://www.geeksforgeeks.org/problems/search-in-linked-list-1664434326/1",
  "Insert at Head / Tail / Nth Position": "https://www.geeksforgeeks.org/problems/linked-list-insertion-1587115620/1",
  "Delete Head / Tail / Nth Node": "https://www.geeksforgeeks.org/problems/delete-a-node-in-single-linked-list/1",
  "Design Linked List": "https://leetcode.com/problems/design-linked-list/",
  "Odd–Even Linked List": "https://leetcode.com/problems/odd-even-linked-list/",
  "Middle of the Linked List": "https://leetcode.com/problems/middle-of-the-linked-list/",
  "Linked List Cycle": "https://leetcode.com/problems/linked-list-cycle/",
  "Linked List Cycle II": "https://leetcode.com/problems/linked-list-cycle-ii/",
  "Remove Nth Node From End": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
  "Reverse a Linked List": "https://leetcode.com/problems/reverse-linked-list/",
  "Reverse Linked List II (between m & n)": "https://leetcode.com/problems/reverse-linked-list-ii/",
  "Palindrome Linked List": "https://leetcode.com/problems/palindrome-linked-list/",
  "Reverse Nodes in k-Group": "https://leetcode.com/problems/reverse-nodes-in-k-group/",
  "Swap Nodes in Pairs": "https://leetcode.com/problems/swap-nodes-in-pairs/",
  "Rotate List": "https://leetcode.com/problems/rotate-list/",
  "Merge Two Sorted Lists": "https://leetcode.com/problems/merge-two-sorted-lists/",
  "Merge K Sorted Lists": "https://leetcode.com/problems/merge-k-sorted-lists/",
  "Sort List": "https://leetcode.com/problems/sort-list/",
  "Reorder List": "https://leetcode.com/problems/reorder-list/",
  "Remove Duplicates from Sorted List": "https://leetcode.com/problems/remove-duplicates-from-sorted-list/",
  "Add Two Numbers": "https://leetcode.com/problems/add-two-numbers/",
  "Add Two Numbers II": "https://leetcode.com/problems/add-two-numbers-ii/",
  "Next Greater Node in Linked List": "https://leetcode.com/problems/next-greater-node-in-linked-list/",
  "Remove Nodes From Linked List": "https://leetcode.com/problems/remove-nodes-from-linked-list/",

  // --- Double Linked List ---
  "Implement Doubly Linked List": "https://www.geeksforgeeks.org/problems/introduction-to-doubly-linked-list/1",
  "Insert a node in a doubly Linkedlist": "https://www.geeksforgeeks.org/problems/insert-a-node-in-doubly-linked-list/1",
  "Delete a node from a doubly Linkedlist": "https://www.geeksforgeeks.org/problems/delete-node-in-doubly-linked-list/1",
  "Reverse Doubly Linked List": "https://www.geeksforgeeks.org/problems/reverse-a-doubly-linked-list/1",
  "LRU Cache": "https://leetcode.com/problems/lru-cache/",
  "LFU Cache": "https://leetcode.com/problems/lfu-cache/",
  "Merge Two Sorted DLLs": "https://www.geeksforgeeks.org/problems/merge-two-sorted-linked-lists/1",
  "Flatten Multilevel DLL": "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/",
  "Convert DLL to Binary Tree": "https://www.geeksforgeeks.org/problems/binary-tree-to-dll/1",

  // --- HashMap ---
  "Majority Element": "https://leetcode.com/problems/majority-element/",
  "Top K Frequent Elements": "https://leetcode.com/problems/top-k-frequent-elements/",
  "Sort Characters By Frequency": "https://leetcode.com/problems/sort-characters-by-frequency/",
  "Task Scheduler (frequency-based greedy)": "https://leetcode.com/problems/task-scheduler/",
  "Subarray Sums Divisible by K": "https://leetcode.com/problems/subarray-sums-divisible-by-k/",
  "Count Subarrays with Sum K": "https://www.geeksforgeeks.org/problems/subarray-with-given-sum-1587115621/1",
  "Longest Substring Without Repeating Characters": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
  "Find All Anagrams in a String": "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
  "Minimum Window Substring": "https://leetcode.com/problems/minimum-window-substring/",
  "Fruit Into Baskets": "https://leetcode.com/problems/fruit-into-baskets/",
  "Longest Substring with At Most K Distinct Characters": "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/",

  // --- Heap ---
  "K Frequent Words": "https://leetcode.com/problems/top-k-frequent-words/",
  "Sort characters by frequency": "https://leetcode.com/problems/sort-characters-by-frequency/",
  "Kth Largest Element in an Array": "https://leetcode.com/problems/kth-largest-element-in-an-array/",
  "Find Median from Data Stream": "https://leetcode.com/problems/find-median-from-data-stream/",
  "Minimum Cost to Connect Ropes": "https://www.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1",
  "Find K Pairs with Smallest Sums": "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/",
  "Smallest Range Covering Elements from K Lists": "https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/",
  "Task Scheduler": "https://leetcode.com/problems/task-scheduler/",
  "Sliding Window Median": "https://leetcode.com/problems/sliding-window-median/",
  "Implement priority queue": "https://www.geeksforgeeks.org/problems/implementation-of-priority-queue-using-binary-heap/1",
  "Implement min heap": "https://www.geeksforgeeks.org/problems/operations-on-binary-min-heap/1",
  "Implement max heap": "https://www.geeksforgeeks.org/problems/operations-on-binary-max-heap/0",
  "Minimum Cost to Connect Sticks": "https://www.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1",
  "Minimum Cost of Ropes": "https://www.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1",
  "Merge Files with Minimum Cost": "https://www.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1",
  "Combine Cards / Numbers with Minimum Cost": "https://www.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1",
  "Reorganize String": "https://leetcode.com/problems/reorganize-string/",

  // --- Recursion ---
  "Factorial of a Number": "https://www.geeksforgeeks.org/problems/find-all-factorial-numbers-less-than-or-equal-to-n3548/0",
  "Fibonacci Number": "https://leetcode.com/problems/fibonacci-number/",
  "Reverse String": "https://leetcode.com/problems/reverse-string/",
  "Power of X": "https://leetcode.com/problems/powx-n/",
  "Merge Sort": "https://www.geeksforgeeks.org/problems/merge-sort/1",
  "Maximum Subarray": "https://leetcode.com/problems/maximum-subarray/",
  "Palindrome Check": "https://www.geeksforgeeks.org/problems/palindrome-string0817/1",
  "Different Ways to Add Parentheses": "https://leetcode.com/problems/different-ways-to-add-parentheses/",

  // --- Tree ---
  "Inorder Traversal": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
  "Preorder Traversal": "https://leetcode.com/problems/binary-tree-preorder-traversal/",
  "Postorder Traversal": "https://leetcode.com/problems/binary-tree-postorder-traversal/",
  "Same Tree Check (DFS variant)": "https://leetcode.com/problems/same-tree/",
  "Diameter of Binary Tree": "https://leetcode.com/problems/diameter-of-binary-tree/",
  "Maximum Depth of Binary Tree": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
  "Path Sum": "https://leetcode.com/problems/path-sum/",
  "Binary Tree Maximum Path Sum": "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
  "Check if Nodes are Cousins": "https://leetcode.com/problems/cousins-in-binary-tree/",
  "Minimum Height of a Binary Tree": "https://leetcode.com/problems/minimum-depth-of-binary-tree/",
  "Print All Nodes at Distance K": "https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/",
  "Boundary Traversal of a Binary Tree": "https://www.geeksforgeeks.org/problems/boundary-traversal-of-binary-tree/1",
  "Vertical Order Traversal": "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/",
  "Top View of a Binary Tree": "https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1",
  "Binary Tree Cameras": "https://leetcode.com/problems/binary-tree-cameras/",
  "Binary Tree Level Order Traversal": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
  "Binary Tree Zigzag Level Order Traversal": "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/",
  "Binary Tree Right Side View": "https://leetcode.com/problems/binary-tree-right-side-view/",
  "Minimum Depth of Binary Tree": "https://leetcode.com/problems/minimum-depth-of-binary-tree/",
  "Average of Levels in Binary Tree": "https://leetcode.com/problems/average-of-levels-in-binary-tree/",
  "Lowest Common Ancestor of Binary Tree": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
  "Find Distance Between Nodes": "https://www.geeksforgeeks.org/problems/min-distance-between-two-given-nodes-of-a-binary-tree/1",
  "Distance Between Two Nodes in a Tree": "https://www.geeksforgeeks.org/problems/min-distance-between-two-given-nodes-of-a-binary-tree/1",
  "Serialize and Deserialize Binary Tree": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
  "Flatten Binary Tree to Linked List": "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/",
  "Populating Next Right Pointers": "https://leetcode.com/problems/populating-next-right-pointers-in-each-node/",
  "Invert Binary Tree": "https://leetcode.com/problems/invert-binary-tree/",
  "Construct Binary Tree from Preorder & Inorder": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",

  // --- BST ---
  "Convert Sorted Array to BST": "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
  "Search in a BST": "https://leetcode.com/problems/search-in-a-binary-search-tree/",
  "Insert into a BST": "https://leetcode.com/problems/insert-into-a-binary-search-tree/",
  "Validate Binary Search Tree": "https://leetcode.com/problems/validate-binary-search-tree/",
  "Delete Node in a BST": "https://leetcode.com/problems/delete-node-in-a-bst/",
  "Recover BST": "https://leetcode.com/problems/recover-binary-search-tree/",
  "Merge 2 BST": "https://www.geeksforgeeks.org/problems/merge-two-bst-s/1",
  "Maximum sum BST in binary Tree": "https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/",
  "Lowest Common Ancestor of BST": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
  "Distance Between Two Nodes in BST": "https://www.geeksforgeeks.org/problems/min-distance-between-two-given-nodes-of-a-binary-tree/1",
  "Closest Binary Search Tree Value": "https://leetcode.com/problems/closest-binary-search-tree-value/",
  "Closest Leaf in BST": "https://www.geeksforgeeks.org/problems/closest-leaf-to-a-given-node-in-binary-tree/0",

  // --- Graph ---
  "01 Matrix": "https://leetcode.com/problems/01-matrix/",
  "Word Ladder": "https://leetcode.com/problems/word-ladder/",
  "Clone Graph": "https://leetcode.com/problems/clone-graph/",
  "Rotting Oranges": "https://leetcode.com/problems/rotting-oranges/",
  "Shortest Path in Binary Matrix": "https://leetcode.com/problems/shortest-path-in-binary-matrix/",
  "Walls and Gates": "https://leetcode.com/problems/walls-and-gates/",
  "Number of Islands": "https://leetcode.com/problems/number-of-islands/",
  "All paths from source to target": "https://leetcode.com/problems/all-paths-from-source-to-target/",
  "Flood Fill": "https://leetcode.com/problems/flood-fill/",
  "Find Eventual Safe States": "https://leetcode.com/problems/find-eventual-safe-states/",
  "Count Components in Graph": "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
  "Surrounded Regions": "https://leetcode.com/problems/surrounded-regions/",
  "Is Graph Bipartite": "https://leetcode.com/problems/is-graph-bipartite/",
  "Directed Cycle Detection": "https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1",
  "Undirected Cycle Detection": "https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1",
  "Longest Cycle in a Graph": "https://leetcode.com/problems/longest-cycle-in-a-graph/",
  "Articulation Points": "https://www.geeksforgeeks.org/problems/articulation-point-1/1",
  "Bridges in Graph / Critical Connections": "https://leetcode.com/problems/critical-connections-in-a-network/",
  "Task Scheduling with Dependencies": "https://leetcode.com/problems/course-schedule/",
  "Course Schedule": "https://leetcode.com/problems/course-schedule/",
  "Course Schedule II": "https://leetcode.com/problems/course-schedule-ii/",
  "Alien Dictionary": "https://www.geeksforgeeks.org/problems/alien-dictionary/1",
  "Cycle Detection in Directed Graph": "https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1",
  "Reconstruct Itinerary": "https://leetcode.com/problems/reconstruct-itinerary/",
  "Minimum spanning Tree": "https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1",
  "Kruskal's algorithm": "https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1",
  "Lexicographically Smallest Equivalent String": "https://leetcode.com/problems/lexicographically-smallest-equivalent-string/",
  "Number of Connected Components in Graph": "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
  "Redundant Connection": "https://leetcode.com/problems/redundant-connection/",
  "Connecting Cities With Minimum Cost": "https://www.geeksforgeeks.org/problems/connecting-the-graph/1",
  "Accounts Merge": "https://leetcode.com/problems/accounts-merge/",
  "Dijkstra Implementation": "https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1",
  "Shortest Path in Weighted Graph": "https://www.geeksforgeeks.org/problems/shortest-path-in-weighted-undirected-graph/1",
  "Minimum Cost Path in Grid": "https://www.geeksforgeeks.org/problems/minimum-cost-path3833/1",
  "Network Delay Time": "https://leetcode.com/problems/network-delay-time/",
  "Cheapest Flights Within K Stops": "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
  "Swim in Rising Water": "https://leetcode.com/problems/swim-in-rising-water/",
  "Path With Minimum Effort": "https://leetcode.com/problems/path-with-minimum-effort/",
  "Negative Weight Cycle Detection": "https://www.geeksforgeeks.org/problems/negative-weight-cycle3504/1",
  "Cheapest Flights Within K Stops (Bellman-Ford variant)": "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
  "Find the City With the Smallest Number of Neighbors at a Threshold Distance": "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/",
  "Transitive Closure": "https://www.geeksforgeeks.org/problems/transitive-closure-of-a-graph0930/1",
  "All-Pairs Shortest Path": "https://www.geeksforgeeks.org/problems/implementing-floyd-warshall2042/1",
  "Detect Negative Cycle Using Floyd-Warshall": "https://www.geeksforgeeks.org/problems/negative-weight-cycle3504/1",

  // --- Backtracking ---
  "Subsets": "https://leetcode.com/problems/subsets/",
  "Subsets II": "https://leetcode.com/problems/subsets-ii/",
  "Combination Sum": "https://leetcode.com/problems/combination-sum/",
  "Combination Sum II": "https://leetcode.com/problems/combination-sum-ii/",
  "Permutations": "https://leetcode.com/problems/permutations/",
  "Permutations II": "https://leetcode.com/problems/permutations-ii/",
  "Next Permutation": "https://leetcode.com/problems/next-permutation/",
  "Generate Parentheses": "https://leetcode.com/problems/generate-parentheses/",
  "Palindrome Partitioning": "https://leetcode.com/problems/palindrome-partitioning/",
  "Restore IP Addresses": "https://leetcode.com/problems/restore-ip-addresses/",
  "N-Queens": "https://leetcode.com/problems/n-queens/",
  "N-Queens II": "https://leetcode.com/problems/n-queens-ii/",
  "Graph Coloring (M-Coloring Problem)": "https://www.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1",
  "Knight's Tour": "https://www.geeksforgeeks.org/problems/knight-walk4521/1",
  "Partition to K Equal Sum Subsets": "https://leetcode.com/problems/partition-to-k-equal-sum-subsets/",
  "Rat in a Maze": "https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1",
  "Sudoku Solver": "https://leetcode.com/problems/sudoku-solver/",
  "Word Search II": "https://leetcode.com/problems/word-search-ii/",
  "Unique Paths III": "https://leetcode.com/problems/unique-paths-iii/",
  "Path with Maximum Gold": "https://leetcode.com/problems/path-with-maximum-gold/",
  "Letter Combinations of a Phone Number": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
  "Expression Add Operators": "https://leetcode.com/problems/expression-add-operators/",
  "All possible Full binary Trees": "https://leetcode.com/problems/all-possible-full-binary-trees/",
  "Word Break 2": "https://leetcode.com/problems/word-break-ii/",

  // --- Greedy ---
  "Merge Intervals": "https://leetcode.com/problems/merge-intervals/",
  "Insert Interval": "https://leetcode.com/problems/insert-interval/",
  "Non-overlapping Intervals": "https://leetcode.com/problems/non-overlapping-intervals/",
  "Meeting Rooms II": "https://leetcode.com/problems/meeting-rooms-ii/",
  "Minimum Number of Arrows to Burst Balloons": "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/",
  "Activity Selection Problem": "https://www.geeksforgeeks.org/problems/activity-selection-1587115620/1",
  "Jump Game": "https://leetcode.com/problems/jump-game/",
  "Jump Game II": "https://leetcode.com/problems/jump-game-ii/",
  "Minimum Number of Taps to Open to Water Garden": "https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/",
  "Car Pooling / Capacity to Transport": "https://leetcode.com/problems/car-pooling/",
  "Largest Number": "https://leetcode.com/problems/largest-number/",
  "Fractional Knapsack": "https://www.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1",
  "Partition Labels": "https://leetcode.com/problems/partition-labels/",
  "Candy Distribution": "https://leetcode.com/problems/candy/",
  "Minimum Platforms / Resource Allocation": "https://www.geeksforgeeks.org/problems/minimum-platforms-1587115620/1",
  "Maximum Units on a Truck": "https://leetcode.com/problems/maximum-units-on-a-truck/",

  // --- DP ---
  "Climbing Stairs": "https://leetcode.com/problems/climbing-stairs/",
  "House Robber": "https://leetcode.com/problems/house-robber/",
  "Maximum Product Subarray": "https://leetcode.com/problems/maximum-product-subarray/",
  "Decode Ways": "https://leetcode.com/problems/decode-ways/",
  "Unique Paths": "https://leetcode.com/problems/unique-paths/",
  "Unique Paths 2": "https://leetcode.com/problems/unique-paths-ii/",
  "Minimum Path Sum": "https://leetcode.com/problems/minimum-path-sum/",
  "Dungeon Game": "https://leetcode.com/problems/dungeon-game/",
  "Cherry Pickup": "https://leetcode.com/problems/cherry-pickup/",
  "Maximum Path Sum in Grid": "https://www.geeksforgeeks.org/problems/path-in-matrix3805/1",
  "Minimum Falling Path Sum": "https://leetcode.com/problems/minimum-falling-path-sum/",
  "Running Sum 2D Array": "https://leetcode.com/problems/range-sum-query-2d-immutable/",
  "Longest Common Subsequence": "https://leetcode.com/problems/longest-common-subsequence/",
  "Longest Palindromic Subsequence": "https://leetcode.com/problems/longest-palindromic-subsequence/",
  "Minimum Insertions to Make String Palindrome": "https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/",
  "Minimum Number of Insertions and Deletions": "https://www.geeksforgeeks.org/problems/minimum-number-of-deletions-and-insertions0209/1",
  "Edit Distance": "https://leetcode.com/problems/edit-distance/",
  "Regular Expression Matching": "https://leetcode.com/problems/regular-expression-matching/",
  "Distinct Subsequences": "https://leetcode.com/problems/distinct-subsequences/",
  "Palindrome Partitioning II": "https://leetcode.com/problems/palindrome-partitioning-ii/",
  "Shortest Common Supersequence": "https://leetcode.com/problems/shortest-common-supersequence/",
  "Scramble String": "https://leetcode.com/problems/scramble-string/",
  "Matrix Chain Multiplication (MCM)": "https://www.geeksforgeeks.org/problems/matrix-chain-multiplication0303/1",
  "Burst Balloons": "https://leetcode.com/problems/burst-balloons/",
  "Minimum Cost to Merge Stones": "https://leetcode.com/problems/minimum-cost-to-merge-stones/",
  "Min cost to cut a stick": "https://leetcode.com/problems/minimum-cost-to-cut-a-stick/",
  "Merge Intervals with Cost": "https://www.geeksforgeeks.org/problems/matrix-chain-multiplication0303/1",
  "Evaluate Expression to True (Boolean Parenthesization)": "https://www.geeksforgeeks.org/problems/boolean-parenthesization5610/1",
  "House Robber III": "https://leetcode.com/problems/house-robber-iii/",
  "Maximum Sum BST in Binary Tree": "https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/",
  "Path Sum III": "https://leetcode.com/problems/path-sum-iii/",
  "0-1 Knapsack": "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1",
  "Partition Equal Subset Sum": "https://leetcode.com/problems/partition-equal-subset-sum/",
  "Partition with given difference": "https://www.geeksforgeeks.org/problems/partitions-with-given-difference/1",
  "Coin Change": "https://leetcode.com/problems/coin-change/",
  "Coin Change II": "https://leetcode.com/problems/coin-change-ii/",
  "Target Sum": "https://leetcode.com/problems/target-sum/",
  "Subset Sum": "https://www.geeksforgeeks.org/problems/subset-sum-problem-1611555638/1",
  "Combination Sum IV": "https://leetcode.com/problems/combination-sum-iv/",

  // --- Trie ---
  "Implement Trie (Prefix Tree)": "https://leetcode.com/problems/implement-trie-prefix-tree/",
  "Add and Search Word": "https://leetcode.com/problems/design-add-and-search-words-data-structure/",
  "Longest common prefix": "https://leetcode.com/problems/longest-common-prefix/",
  "Longest word in dictionary": "https://leetcode.com/problems/longest-word-in-dictionary/",
  "Search Suggestions System": "https://leetcode.com/problems/search-suggestions-system/",
  "Word Break": "https://leetcode.com/problems/word-break/",
  "Word Break 2": "https://leetcode.com/problems/word-break-ii/",
  "Concatenated Words": "https://leetcode.com/problems/concatenated-words/",
  "Replace Words": "https://leetcode.com/problems/replace-words/",
  "Maximum XOR of Two Numbers in Array": "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/",
  "Maximum XOR With an Element From Array": "https://leetcode.com/problems/maximum-xor-with-an-element-from-array/",
  "Bit Manipulation / Subset XOR Problems": "https://www.geeksforgeeks.org/problems/subarray-xor/0",

  // --- Bit Manipulation ---
  "Missing Number": "https://leetcode.com/problems/missing-number/",
  "Number of 1 Bits / Hamming Weight": "https://leetcode.com/problems/number-of-1-bits/",
  "Alternating Bits": "https://leetcode.com/problems/binary-number-with-alternating-bits/",
  "Check kth bit is set or not": "https://www.geeksforgeeks.org/problems/check-whether-k-th-bit-is-set-or-not-1587115620/1",
  "Power of Two": "https://leetcode.com/problems/power-of-two/",
  "Unique Numbers 2": "https://www.geeksforgeeks.org/problems/unique-numbers2unique-numbers2unique-numbers2/1",
  "Single Number": "https://leetcode.com/problems/single-number/",
  "Single Number II": "https://leetcode.com/problems/single-number-ii/",
  "Single Number III": "https://leetcode.com/problems/single-number-iii/",
  "Subarray XOR Queries / K-th XOR": "https://www.geeksforgeeks.org/problems/subarray-xor/0",
  "Sum of Subset XOR Totals": "https://leetcode.com/problems/sum-of-all-subset-xor-totals/",
};

// Read the current patternData.js
const filePath = path.join(__dirname, '..', 'src', 'patternData.js');
const raw = fs.readFileSync(filePath, 'utf-8');

// Parse the data
const dataMatch = raw.match(/export const PATTERN_DATA = (\[[\s\S]*?\n\]);/);
const data = new Function('return ' + dataMatch[1])();

// Helper: generate a fallback LeetCode slug from problem name
function toLeetcodeSlug(name) {
  return name
    .toLowerCase()
    .replace(/[()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

let matched = 0, generated = 0;

// Add links to every problem
for (const topic of data) {
  for (const pat of topic.patterns) {
    for (const prob of pat.problems) {
      if (LINK_MAP[prob.name]) {
        prob.link = LINK_MAP[prob.name];
        matched++;
      } else {
        // Generate LeetCode URL as fallback
        prob.link = `https://leetcode.com/problems/${toLeetcodeSlug(prob.name)}/`;
        generated++;
      }
    }
  }
}

// Generate output
let output = 'export const PATTERN_DATA = [\n';
for (const topic of data) {
  output += `  {\n`;
  output += `    topic: ${JSON.stringify(topic.topic)},\n`;
  output += `    description: ${JSON.stringify(topic.description)},\n`;
  output += `    icon: ${JSON.stringify(topic.icon)},\n`;
  output += `    color: ${JSON.stringify(topic.color)},\n`;
  output += `    patterns: [\n`;
  for (const pat of topic.patterns) {
    output += `      { name: ${JSON.stringify(pat.name)}, desc: ${JSON.stringify(pat.desc)}, problems: [\n`;
    for (const prob of pat.problems) {
      output += `        { id: ${prob.id}, name: ${JSON.stringify(prob.name)}, difficulty: ${JSON.stringify(prob.difficulty)}, companies: ${JSON.stringify(prob.companies)}, link: ${JSON.stringify(prob.link)} },\n`;
    }
    output += `      ] },\n`;
  }
  output += `    ],\n`;
  output += `  },\n`;
}
output += `];\n\n`;
output += `export const TOTAL_PROBLEMS = PATTERN_DATA.reduce(\n`;
output += `  (sum, topic) => sum + topic.patterns.reduce((s, p) => s + p.problems.length, 0), 0\n`;
output += `);\n\n`;
output += `export const TOTAL_PATTERNS = PATTERN_DATA.reduce(\n`;
output += `  (sum, topic) => sum + topic.patterns.length, 0\n`;
output += `);\n`;

fs.writeFileSync(filePath, output, 'utf-8');
console.log(`Done! ${matched} matched from map, ${generated} auto-generated. Total: ${matched + generated}`);
