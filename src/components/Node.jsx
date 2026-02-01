import ActionNode from "./nodes/ActionNode";
import BranchNode from "./nodes/BranchNode";
import EndNode from "./nodes/EndNode";

function Node({ node, setWorkflow }) {
  return (
    <div style={{ marginLeft: "30px" }}>
      {/* START + ACTION */}
      {(node.type === "start" || node.type === "action") && (
        <ActionNode node={node} setWorkflow={setWorkflow} />
      )}

      {/* BRANCH */}
      {node.type === "branch" && (
        <BranchNode node={node} setWorkflow={setWorkflow} />
      )}

      {/* END */}
      {node.type === "end" && <EndNode node={node} />}

      {/* CHILDREN (Action / Start) */}
      {node.children &&
        node.children.map(child => (
          <Node
            key={child.id}
            node={child}
            setWorkflow={setWorkflow}
          />
        ))}

      {/* BRANCH CHILDREN */}
      {node.branches && (
        <div style={{ display: "flex", gap: "40px" }}>
          {node.branches.true && (
            <Node
              node={node.branches.true}
              setWorkflow={setWorkflow}
            />
          )}
          {node.branches.false && (
            <Node
              node={node.branches.false}
              setWorkflow={setWorkflow}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default Node;
