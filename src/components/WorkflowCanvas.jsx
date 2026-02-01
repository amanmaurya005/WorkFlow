import Node from "./Node";

function WorkflowCanvas({ workflow, setWorkflow }) {
  return (
    <div className="canvas">
      <Node node={workflow} setWorkflow={setWorkflow} />
    </div>
  );
}

export default WorkflowCanvas;
