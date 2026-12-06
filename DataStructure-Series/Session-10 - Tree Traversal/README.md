# Session 10 - Tree Traversal

Study completed implementations for visiting every node of a binary tree.
Each example and its matching `_solution.js` file contain the same completed
code. The individual DFS files keep the relevant traversal from the complete
tree implementation.

Each JavaScript file is self-contained, like the previous session. `Node`,
`BinarySearchTree`, `insert`, `find`, and `contains` are included.
Inputs are finite numbers. Inserting a duplicate leaves the tree unchanged
and returns `undefined`. Traversals return arrays of values without changing
the tree. These implementations assume a non-empty tree; calling a traversal
on an empty tree throws an error.

## Examples

- `BFS/` contains breadth first search examples and their solutions.
- `DFS/` contains all three depth first orders, the combined exercise, and their solutions.

| Topic | Completed example | Separate solution |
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
The implementations use `queue.shift()` to remove the first queued node.

For DFS, a recursive `traverse` helper visits each child only when it exists.
The position of `data.push(node.value)` relative to the two recursive calls
determines the traversal order. The result array belongs to each method call so repeated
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

`BFS/BFSExercise.js` uses the same BFS method body under the exercise name
`breadthFirstSearch()`. `DFS/DFSExercise.js` contains all three completed
methods: `DFSPreOrder()`, `DFSInOrder()`, and `DFSPostOrder()`. Both use the
exercise tree shown above.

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

Every file ends with traversal calls on its example tree. These calls return
arrays without printing them. To display a result, wrap the call in
`console.log`, for example `console.log(tree.BFS());` in `BFS/BFS.js`.

Check a single node, a tree with only left children, and a tree with only
right children. Call a method twice and confirm that its output is unchanged
and the original child links are preserved.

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

DFS takes `O(n)` time and returns `O(n)` values. Its recursive helper uses
`O(h)` stack space: `O(log n)` when balanced and `O(n)` for a chain.
Very deep trees can exceed the JavaScript call stack.

BFS visits each node once and uses `O(w)` queue space, where `w` is the maximum
tree width, plus `O(n)` result storage. Array `shift()` may move the remaining
elements; with a linear-time shift, the total BFS running time can be
`O(n²)` in the worst case. A queue with constant-time removal gives `O(n)`
traversal time.
