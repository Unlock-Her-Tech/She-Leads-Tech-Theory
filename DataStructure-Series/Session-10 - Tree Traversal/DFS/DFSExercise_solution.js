// Session 10 - Tree Traversal: Depth First Search exercise solution
// Try DFSExercise.js first.
// Run each file separately. Return an array of values; leave the tree unchanged.
// Each traversal: O(n) time, O(h) call stack, and O(n) result storage.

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

  // Visit the node, then its left subtree, then its right subtree.
  DFSPreOrder() {
    const data = [];

    function visit(node) {
      if (node === null) return;
      data.push(node.value);
      visit(node.left);
      visit(node.right);
    }

    visit(this.root);
    return data;
  }

  // Visit the left subtree, then the node, then the right subtree.
  DFSInOrder() {
    const data = [];

    function visit(node) {
      if (node === null) return;
      visit(node.left);
      data.push(node.value);
      visit(node.right);
    }

    visit(this.root);
    return data;
  }

  // Visit the left subtree, then the right subtree, then the node.
  DFSPostOrder() {
    const data = [];

    function visit(node) {
      if (node === null) return;
      visit(node.left);
      visit(node.right);
      data.push(node.value);
    }

    visit(this.root);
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

console.log(tree.DFSPreOrder()); // [15, 10, 1, 5, 12, 20, 50]
console.log(tree.DFSInOrder()); // [1, 5, 10, 12, 15, 20, 50]
console.log(tree.DFSPostOrder()); // [5, 1, 12, 10, 50, 20, 15]
console.log(new BinarySearchTree().DFSPreOrder()); // []
console.log(new BinarySearchTree().DFSInOrder()); // []
console.log(new BinarySearchTree().DFSPostOrder()); // []
