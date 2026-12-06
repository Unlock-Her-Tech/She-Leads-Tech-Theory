# Session 10 - Tree Traversal

Practise visiting every node of a binary tree. Start with the exercise files,
then compare your work with the matching `_solution.js` files.

Each JavaScript file is self-contained, like the previous session. `Node`,
`BinarySearchTree`, and `insert` are provided so you can focus on traversal.
Inputs are finite numbers, and inserting a duplicate leaves the tree unchanged.
Every traversal returns an array of values without changing the tree. An empty
tree returns `[]`.

## Examples

- `BFS/` contains breadth first search examples and their solutions.
- `DFS/` contains all three depth first orders, the combined exercise, and their solutions.

| Topic | Exercise | Separate solution |
| --- | --- | --- |
| Breadth first search | [BFS.js](BFS/BFS.js) | [BFS_solution.js](BFS/BFS_solution.js) |
| Depth first pre-order | [DFSPreOrder.js](DFS/DFSPreOrder.js) | [DFSPreOrder_solution.js](DFS/DFSPreOrder_solution.js) |
| Depth first post-order | [DFSPostOrder.js](DFS/DFSPostOrder.js) | [DFSPostOrder_solution.js](DFS/DFSPostOrder_solution.js) |
| Depth first in-order | [DFSInOrder.js](DFS/DFSInOrder.js) | [DFSInOrder_solution.js](DFS/DFSInOrder_solution.js) |
| Binary search tree BFS exercise | [BFSExercise.js](BFS/BFSExercise.js) | [BFSExercise_solution.js](BFS/BFSExercise_solution.js) |
| Binary search tree DFS exercise | [DFSExercise.js](DFS/DFSExercise.js) | [DFSExercise_solution.js](DFS/DFSExercise_solution.js) |

## Walkthrough tree

Insert `10, 6, 15, 3, 8, 20` in that order:

```text
        10
       /  \
      6    15
     / \     \
    3   8     20
```

| Traversal | Visit order | Expected result |
| --- | --- | --- |
| BFS | Level by level, left to right | `[10, 6, 15, 3, 8, 20]` |
| DFS pre-order | Node, left, right | `[10, 6, 3, 8, 15, 20]` |
| DFS post-order | Left, right, node | `[3, 8, 6, 20, 15, 10]` |
| DFS in-order | Left, node, right | `[3, 6, 8, 10, 15, 20]` |

For BFS, put the root into a FIFO queue. Repeatedly remove the next node,
record its value, and enqueue its left and then right children if they exist.
The solutions use an array with a moving head index so removing a node does
not shift the remaining elements.

For DFS, use a recursive helper that stops at `null`. The position of
`data.push(node.value)` relative to the two recursive calls determines the
traversal order. The result array belongs to each method call so repeated
calls start fresh.

## Coding exercises

Both exercises insert `15, 20, 10, 12, 1, 5, 50`:

```text
        15
       /  \
      10   20
     /  \    \
    1   12    50
     \
      5
```

Implement `breadthFirstSearch()` in `BFS/BFSExercise.js`. In `DFS/DFSExercise.js`,
implement `DFSPreOrder()`, `DFSInOrder()`, and `DFSPostOrder()`.

| Method | Expected result |
| --- | --- |
| `breadthFirstSearch()` | `[15, 10, 20, 1, 12, 50, 5]` |
| `DFSPreOrder()` | `[15, 10, 1, 5, 12, 20, 50]` |
| `DFSInOrder()` | `[1, 5, 10, 12, 15, 20, 50]` |
| `DFSPostOrder()` | `[5, 1, 12, 10, 50, 20, 15]` |

## Run

Use Node.js from this folder. No packages are needed:

```sh
node BFS/BFS_solution.js
node DFS/DFSPreOrder_solution.js
node DFS/DFSPostOrder_solution.js
node DFS/DFSInOrder_solution.js
node BFS/BFSExercise_solution.js
node DFS/DFSExercise_solution.js
```

The exercise methods contain TODOs. Implement them, uncomment their example
calls, and run the file separately, for example `node BFS/BFS.js`.

Check an empty tree, a single node, a tree with only left children, and a tree
with only right children. Call the method twice and confirm that the output
is unchanged and the original child links are preserved.

## Choosing a traversal

- BFS groups visits by depth. Use it for level-based processing or finding
  the shallowest matching node. A wide tree needs a larger active queue.
- DFS pre-order processes a parent before its descendants. It is useful for
  recording tree structure; include null markers if you need to reconstruct
  an arbitrary binary tree unambiguously.
- DFS post-order processes descendants before their parent, useful for
  subtree calculations or removing children before their parent.
- DFS in-order returns sorted values for a binary search tree. An arbitrary
  binary tree does not guarantee sorted output.

All four traversals take `O(n)` time and return `O(n)` values. Recursive DFS
uses `O(h)` stack space: `O(log n)` when balanced and `O(n)` for a chain.
Very deep trees can exceed the JavaScript call stack.

A queue that removes processed entries can use `O(w)` auxiliary space,
where `w` is the maximum tree width. These array-and-index implementations
retain `O(n)` array slots even though they clear processed references, so
their queue storage is `O(n)`. Result storage is counted separately.
