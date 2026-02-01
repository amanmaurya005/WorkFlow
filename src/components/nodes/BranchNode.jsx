import { createNode } from "../../utils/createNode";
import { deleteNode } from "../../utils/deleteNode";

function BranchNode({ node, setWorkflow }) {
    function addToBranch(branchType, type) {
        setWorkflow(prev => {
            const copy = structuredClone(prev);

            function traverse(current) {
                if (current.id === node.id) {
                    current.branches[branchType] = createNode(type);
                    return;
                }

                if (current.children) {
                    current.children.forEach(traverse);
                }

                if (current.branches) {
                    if (current.branches.true) traverse(current.branches.true);
                    if (current.branches.false) traverse(current.branches.false);
                }
            }

            traverse(copy);
            return copy;
        });
    }

    return (
        <div className="node branch">
            <strong>{node.label}</strong>

            <div style={{ marginTop: "8px" }}>
                <button onClick={() => addToBranch("true", "action")}>
                    + True Action
                </button>
                <button onClick={() => addToBranch("false", "action")}>
                    + False Action
                </button>
                <button
                    onClick={() => {
                        setWorkflow(prev => {
                            const copy = structuredClone(prev);
                            deleteNode(copy, node.id);
                            return copy;
                        });
                    }}
                >
                    ❌ Delete
                </button>
            </div>
        </div>
    );
}

export default BranchNode;
