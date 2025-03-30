import { useState, useEffect } from "react";
import axios from "axios";
const TaskCard = ({ title, status, assignee, task }) => {
  const [statu, setStatus] = useState(status);

  async function statusUp(status) {
    const r = await axios
      .post(
        import.meta.env.VITE_SERVER + `/updateTask/${status}/${task.project}`,
        {
          headers: {
            "Content-Type": "application/json",
          },
          data: task,
        }
      )
      .then((r) => {
        console.log(r);
      });
  }

  const handleStatusChange = async (e) => {
    setStatus(e.target.value);
    await statusUp(e.target.value);
  };

  return (
    <div className="p-4 bg-black shadow-md rounded-lg  border-2 border-gray-600 flex items-center justify-between hover:border-white">
      <div>
        <h3 className="text-lg text-white font-semibold">{title}</h3>
        <p className="text-sm text-white ">Assigned to: {assignee}</p>
      </div>

      <select
        value={statu}
        onChange={handleStatusChange}
        className={`mt-1 p-2  w-1/5 rounded-md bg-black border-2 border-gray-600 text-white `}
      >
        <option className="bg-red-600" value="Pending">
          Pending
        </option>
        <option className="bg-blue-600" value="In Progress">
          In Progress
        </option>
        <option className="bg-green-600" value="Completed">
          Completed
        </option>
      </select>
    </div>
  );
};

export default TaskCard;
