import { Link, useNavigate } from "react-router-dom";
import ProjectDetails from "./ProjectDetails";
import { useEffect } from "react";
const Projects = ({ projects }) => {
  const navigate = useNavigate();

  function cH(project) {
    navigate(`/projects/${project.id}`, { state: { project } });
  }
  useEffect(() => {
    console.log(projects);
  }, [projects]);
  return (
    <div className="p-6">
      <h1 className="text-3xl  text-white bg-black font-bold">Projects</h1>
      <div className="mt-5 bg-black">
        {projects ? (
          projects.map((project, k) => (
            <div
              key={k}
              onClick={() => {
                cH(project);
              }}
              className="block border-2 border-gray-500 p-4 bg-black text-white  rounded-lg mb-3"
            >
              <h2 className="text-xl bg-black text-white font-semibold">
                {project.name}
              </h2>
              <p className="bg-black text-white">
                {project.tasks.length} tasks
              </p>
            </div>
          ))
        ) : (
          <div></div>
        )}
      </div>
    </div>
  );
};

export default Projects;
