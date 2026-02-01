import { useState } from "react";
import { initialWorkflow } from "./data/initialWorkflow";
import WorkflowCanvas from "./components/WorkflowCanvas";

function App() {
  const [workflow, setWorkflow] = useState(initialWorkflow);
  
  
  function handleSave() {
    console.log("WORKFLOW JSON:", workflow);
    alert("Workflow saved! Check console.");
  }

  return (
    <div>
      <h1>Workflow Builder</h1>
       <button onClick={handleSave}>💾 Save Workflow</button> 
      <WorkflowCanvas workflow={workflow} setWorkflow={setWorkflow} />
    </div>
  );
}

export default App;
