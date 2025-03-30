import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import Tasks from "./pages/Tasks";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [projects, getProj] = useState([]);
  const [tasks, getTask] = useState([]);

  useEffect(() => {
    async function getP() {
      const y = await axios
        .request(import.meta.env.VITE_SERVER + "/projects")
        .then((r) => {
          getProj(r.data);
          return r;
        });
      return y;
    }
    async function getT() {
      const y = await axios
        .request(import.meta.env.VITE_SERVER + "/tasks")
        .then((r) => {
          getTask(r.data);
          return r;
        });
      return y;
    }
    getP();
    getT();
  }, []);
  // useEffect(()=>{console.log(projects);},[projects]);
  // useEffect(()=>{console.log(tasks);},[tasks]);
  return (
    <Router>
      <div className="flex bg-black">
        <Sidebar />
        <div className="flex-1">
          <Navbar />
          <div className="p-4">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route
                path="/projects"
                element={<Projects projects={projects} />}
              />
              <Route path="/projects/:id" element={<ProjectDetails />} />
              <Route path="/tasks" element={<Tasks tasks={tasks} />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
