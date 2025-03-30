import { useEffect, useState } from "react";
import axios from "axios";
const AddTaskForm = ({ setAdd }) => {
  const [task, setTask] = useState({
    title: "",
    status: "Pending",
    project: "",
  });

  useEffect(() => {
    console.log(task);
  }, [task]);
  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    var uptask = { title: task.title, status: task.status };
    const r = await axios
      .post(import.meta.env.VITE_SERVER + `/tasks/${task.project}`, {
        headers: {
          "Content-Type": "application/json",
        },
        data: uptask,
      })
      .then((r) => {
        console.log(r);
      });
    setAdd(false);
    if (!task.name.trim() || !task.description.trim()) return;
    setProject({ title: "", status: "Pending", project: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 fixed top-1/3 left-1/3 border rounded-lg shadow-md bg-black text-white space-y-4"
    >
      <h2 className="text-lg font-semibold">Add New Project</h2>
      <input
        type="text"
        name="title"
        value={task.name}
        onChange={handleChange}
        placeholder="Task Name"
        className="w-full bg-gray-700 text-white p-2 border rounded-md"
      />{" "}
      <input
        type="text"
        name="project"
        value={task.project}
        onChange={handleChange}
        placeholder="Project Name"
        className="w-full bg-gray-700 text-white p-2 border rounded-md"
      />
      <button
        type="submit"
        className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
      >
        Add Task
      </button>
    </form>
  );
};

export default AddTaskForm;
