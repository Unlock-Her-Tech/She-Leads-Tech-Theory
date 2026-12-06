// Session 10 - Tree Traversal: Breadth First Search exercise solution
// Try BFSExercise.js first.
// Run each file separately. Return an array of values; leave the tree unchanged.
// Time: O(n). Array queue storage: O(n); result storage: O(n).

class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  // Provided setup: finite numbers; duplicate values leave the tree unchanged.
  insert(value) {
    if (this.root === null) {
      this.root = new Node(value);
      return this;
    }

    let current = this.root;
    while (true) {
      if (value === current.value) return this;
      const side = value < current.value ? "left" : "right";
      if (current[side] === null) {
        current[side] = new Node(value);
        return this;
      }
      current = current[side];
    }
  }

  // Visit every level from left to right using a FIFO queue.
  breadthFirstSearch() {
    if (this.root === null) return [];

    const data = [];
    const queue = [this.root];
    let head = 0;

    while (head < queue.length) {
      const node = queue[head];
      queue[head] = null; // Release processed references without shifting the array.
      head += 1;
      data.push(node.value);
      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }

    return data;
  }

}

//          15
//         /  \
//        10   20
//       /  \    \
//      1   12    50
//       \
//        5
const tree = new BinarySearchTree();
tree.insert(15).insert(20).insert(10).insert(12).insert(1).insert(5).insert(50);

console.log(tree.breadthFirstSearch()); // [15, 10, 20, 1, 12, 50, 5]
console.log(new BinarySearchTree().breadthFirstSearch()); // []
