import { useEffect, useState } from "react";
import axios from "axios";
const AddProjectForm = ({ setAdd }) => {
  const [project, setProject] = useState({
    name: "",
    description: "",
    tasks: [],
  });

  useEffect(() => {
    console.log(project);
  }, [project]);
  const handleChange = (e) => {
    setProject({ ...project, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const r = await axios
      .post(import.meta.env.VITE_SERVER + `/projects`, {
        headers: {
          "Content-Type": "application/json",
        },
        data: project,
      })
      .then((r) => {
        console.log(r);
      });
    setAdd(false);
    if (!project.name.trim() || !project.description.trim()) return;
    setProject({ name: "", description: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 fixed top-1/3 left-1/3 border rounded-lg shadow-md bg-black text-white space-y-4"
    >
      <h2 className="text-lg font-semibold">Add New Project</h2>
      <input
        type="text"
        name="name"
        value={project.name}
        onChange={handleChange}
        placeholder="Project Name"
        className="w-full bg-gray-700 text-white p-2 border rounded-md"
      />
      <textarea
        name="description"
        value={project.description}
        onChange={handleChange}
        placeholder="Project Description"
        className="w-full bg-gray-700 text-white p-2 border rounded-md"
      />
      <button
        type="submit"
        className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
      >
        Add Project
      </button>
    </form>
  );
};

export default AddProjectForm;
