import { useState } from "react";
import AddProjectForm from "./AddProjectForm";
import AddTaskForm from "./AddTaskForm";

const Navbar = () => {
  const[add,setAdd]=useState(false);
  const[add1,setAdd1]=useState(false);

    return (
      <div className="w-full bg-black shadow p-4 flex justify-between">
        {add ? <AddProjectForm setAdd={setAdd}></AddProjectForm>:<></>}
        {add1 ? <AddTaskForm setAdd={setAdd1}></AddTaskForm>:<></>}
        <h2 className="text-xl font-semibold text-white">Project Management</h2>
        <div>
        <button onClick={()=>{setAdd1(!add1);}} className="bg-blue-500 text-white mx-2 px-6 py-2 rounded">+ New Task</button>

          <button onClick={()=>{setAdd(!add);}} className="bg-blue-500 text-white px-4 py-2 rounded">+ New Project</button>
        </div>
      </div>
    );
  };
  
  export default Navbar;
  