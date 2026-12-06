// Session 10 - Tree Traversal: BFS solution
// Try BFS.js first.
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
  BFS() {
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

//          10
//         /  \
//        6    15
//       / \     \
//      3   8     20
const tree = new BinarySearchTree();
tree.insert(10).insert(6).insert(15).insert(3).insert(8).insert(20);

console.log(tree.BFS()); // [10, 6, 15, 3, 8, 20]
console.log(new BinarySearchTree().BFS()); // []
console.log(new BinarySearchTree().insert(10).BFS()); // [10]
