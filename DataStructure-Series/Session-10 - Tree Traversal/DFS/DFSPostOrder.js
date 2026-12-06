// Session 10 - Tree Traversal: DFSPostOrder
// Compare your work with DFSPostOrder_solution.js after trying the question.
// Run each file separately. Return an array of values; leave the tree unchanged.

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

  // Visit the left subtree, then the right subtree, then the node.
  DFSPostOrder() {
    // TODO: Implement DFSPostOrder. Return [] for an empty tree.
    throw new Error("DFSPostOrder not implemented");
  }

}

//          10
//         /  \
//        6    15
//       / \     \
//      3   8     20
const tree = new BinarySearchTree();
tree.insert(10).insert(6).insert(15).insert(3).insert(8).insert(20);

// Uncomment after implementing the traversal methods.
// console.log(tree.DFSPostOrder()); // [3, 8, 6, 20, 15, 10]
// console.log(new BinarySearchTree().DFSPostOrder()); // []
// console.log(new BinarySearchTree().insert(10).DFSPostOrder()); // [10]
