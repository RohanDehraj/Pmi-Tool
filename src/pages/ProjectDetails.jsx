import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
const ProjectDetails = () => {
  const [isEditing, setIsEditing] = useState(false);
  const project = useLocation().state.project;
  const [editedProject, setEditedProject] = useState(project);
  const handleChange = (e) => {
    setEditedProject({ ...editedProject, [e.target.name]: e.target.value });
  };
  useEffect(() => {
    console.log(editedProject);
  }, [editedProject]);
  const handleSave = async () => {
    const upproj = {};
    upproj.name = editedProject.name;
    upproj.description = editedProject.description;
    upproj.tasks = editedProject.tasks;
    console.log(upproj);
    const r = await axios
      .post(import.meta.env.VITE_SERVER + `/updateProject/${project.name}`, {
        headers: {
          "Content-Type": "application/json",
        },
        data: upproj,
      })
      .then((r) => {
        console.log(r);
      });
    setIsEditing(false);
  };

  return (
    <div className="max-w-3xl mx-auto bg-black shadow-lg rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">
          {isEditing ? "Edit Project" : "Project Details"}
        </h2>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          {isEditing ? "Cancel" : "Edit"}
        </button>
      </div>

      {isEditing ? (
        <div className="space-y-4">
          <input
            type="text"
            name="name"
            value={editedProject.name}
            onChange={handleChange}
            className="w-full text-white bg-black px-4 py-2 border rounded-md"
            placeholder="Project Name"
          />
          <textarea
            name="description"
            value={editedProject.description}
            onChange={handleChange}
            className="w-full text-white bg-black px-4 py-2 border rounded-md"
            placeholder="Project Description"
            rows="3"
          ></textarea>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
          >
            Save
          </button>
        </div>
      ) : (
        <div>
          <p className="text-gray-100">
            <strong>Name:</strong> {editedProject.name}
          </p>
          <p className="text-gray-100">
            <strong>Description:</strong> {editedProject.description}
          </p>
        </div>
      )}

      <h3 className="mt-6 text-xl font-semibold">Tasks</h3>
      <ul className="mt-2 space-y-2">
        {editedProject.tasks.length > 0 ? (
          editedProject.tasks.map((task) => (
            <li
              key={task.id}
              className="p-3 bg-black rounded-md flex text-white justify-between"
            >
              <span>{task.title}</span>
              <span
                className={`px-2 py-1 text-sm rounded-full ${
                  task.status === "Completed"
                    ? "bg-green-500 text-white"
                    : "bg-yellow-500 text-white"
                }`}
              >
                {task.status}
              </span>
            </li>
          ))
        ) : (
          <p className="text-gray-100">No tasks assigned yet.</p>
        )}
      </ul>
    </div>
  );
};

export default ProjectDetails;
