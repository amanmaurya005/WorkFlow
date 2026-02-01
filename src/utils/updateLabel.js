export function updateLabel(tree, id, newLabel) {
  if (!tree) return;

  if (tree.id === id) {
    tree.label = newLabel;
    return;
  }

  if (tree.children) {
    tree.children.forEach(child =>
      updateLabel(child, id, newLabel)
    );
  }

  if (tree.branches) {
    if (tree.branches.true)
      updateLabel(tree.branches.true, id, newLabel);
    if (tree.branches.false)
      updateLabel(tree.branches.false, id, newLabel);
  }
}
