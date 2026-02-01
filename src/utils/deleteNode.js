export function deleteNode(tree, targetId) {
  if (!tree) return null;

  // Handle children (Action / Start)
  if (tree.children) {
    tree.children = tree.children.flatMap(child => {
      if (child.id === targetId) {
        return child.children || [];
      }
      return deleteNode(child, targetId) || child;
    });
  }

  // Handle branches
  if (tree.branches) {
    for (const key of ["true", "false"]) {
      const branch = tree.branches[key];

      if (!branch) continue;

      if (branch.id === targetId) {
        tree.branches[key] =
          branch.children?.[0] ||
          branch.branches?.true ||
          branch.branches?.false ||
          null;
      } else {
        deleteNode(branch, targetId);
      }
    }
  }

  return tree;
}
