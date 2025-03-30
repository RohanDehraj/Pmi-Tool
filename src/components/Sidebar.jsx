import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-28 h-screen bg-black text-white p-5 border-r-gray-700 border-r-2  rounded-md">
      <h1 className="text-2xl font-bold">PM Tool</h1>
      <nav className="mt-10">
        <ul>
          <li className="mb-4">
            <Link to="/" className="hover:text-gray-400">Dashboard</Link>
          </li>
          <li className="mb-4">
            <Link to="/projects" className="hover:text-gray-400">Projects</Link>
          </li>
          <li className="mb-4">
            <Link to="/tasks" className="hover:text-gray-400">Tasks</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
