export function addChild(tree, parentId, newNode) {
  if (tree.id === parentId) {
    tree.children.push(newNode);
    return;
  }

  if (tree.children) {
    tree.children.forEach(child =>
      addChild(child, parentId, newNode)
    );
  }

  if (tree.branches) {
    if (tree.branches.true)
      addChild(tree.branches.true, parentId, newNode);
    if (tree.branches.false)
      addChild(tree.branches.false, parentId, newNode);
  }
}
