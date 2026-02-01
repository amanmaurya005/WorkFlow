export function createNode(type) {
  return {
    id: Date.now().toString(),
    type,
    label:
      type === "action"
        ? "New Action"
        : type === "branch"
        ? "New Condition"
        : "End",
    children: type === "branch" ? null : [],
    branches:
      type === "branch"
        ? { true: null, false: null }
        : undefined
  };
}
