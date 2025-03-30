import { Link } from "react-router-dom";

const ProjectCard = ({ id, name, totalTasks, completedTasks }) => {
  const progress = (completedTasks / totalTasks) * 100;

  return (
    <div className="p-6 bg-white shadow-md rounded-lg">
      <h3 className="text-xl font-semibold">{name}</h3>
      <p className="text-gray-500">{completedTasks} of {totalTasks} tasks completed</p>
      
      <div className="w-full bg-gray-200 h-3 rounded-full mt-3">
        <div className="h-3 bg-blue-500 rounded-full" style={{ width: `${progress}%` }}></div>
      </div>

      <Link to={`/projects/${id}`} className="mt-4 block text-blue-600 hover:underline">
        View Project →
      </Link>
    </div>
  );
};

export default ProjectCard;
