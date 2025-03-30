const Dashboard = () => {
    return (
      <div className="p-6 bg-black">
        <h1 className="text-3xl text-white bg-black font-bold">Dashboard</h1>
        <div className="mt-5 grid grid-cols-3 gap-6">
          <div className="bg-black border-2 border-gray-700  text-white p-6 rounded-lg shadow">Projects: 5</div>
          <div className="bg-black border-2 border-gray-700 text-white p-6 rounded-lg shadow">Tasks: 12</div>
          <div className="bg-black border-2 border-gray-700  text-white p-6 rounded-lg shadow">Completed: 8</div>
        </div>
      </div>
    );
  };
  
  export default Dashboard;
  