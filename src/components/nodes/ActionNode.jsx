import { createNode } from "../../utils/createNode";
import { addChild } from "../../utils/updateTree";
import { deleteNode } from "../../utils/deleteNode";
import { useState } from "react";
import { updateLabel } from "../../utils/updateLabel";

function ActionNode({ node, setWorkflow }) {

    const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(node.label);

  
  function save() {
    setWorkflow(prev => {
      const copy = structuredClone(prev);
      updateLabel(copy, node.id, value);
      return copy;
    });
    setEditing(false);
  }

  function handleAdd(type) {
    setWorkflow(prev => {
      const copy = structuredClone(prev);
      addChild(copy, node.id, createNode(type));
      return copy;
    });
  }

  function handleDelete() {
    if (node.type === "start") return;

    setWorkflow(prev => {
      const copy = structuredClone(prev);
      deleteNode(copy, node.id);
      return copy;
    });
  }

  return (
    <div className="node">
        {editing ? (
        <input
          value={value}
          autoFocus
          onChange={e => setValue(e.target.value)}
          onBlur={save}
          onKeyDown={e => e.key === "Enter" && save()}
        />
      ) : (
        <strong onClick={() => setEditing(true)}>
          {node.label}
        </strong>
      )}
      <div>
        <button onClick={() => handleAdd("action")}>+ Action</button>
        <button onClick={() => handleAdd("branch")}>+ Branch</button>
        <button onClick={() => handleAdd("end")}>+ End</button>
          <button onClick={handleDelete}>❌ Delete</button>
      </div >
    </div>
  );
}

export default ActionNode;
