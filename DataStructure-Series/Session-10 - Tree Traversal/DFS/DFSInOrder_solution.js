// Session 10 - Tree Traversal: DFSInOrder solution
// Try DFSInOrder.js first.
// Run each file separately. Return an array of values; leave the tree unchanged.
// Time: O(n). Call stack: O(h); result storage: O(n).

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

}

//          10
//         /  \
//        6    15
//       / \     \
//      3   8     20
const tree = new BinarySearchTree();
tree.insert(10).insert(6).insert(15).insert(3).insert(8).insert(20);

console.log(tree.DFSInOrder()); // [3, 6, 8, 10, 15, 20]
console.log(new BinarySearchTree().DFSInOrder()); // []
console.log(new BinarySearchTree().insert(10).DFSInOrder()); // [10]
