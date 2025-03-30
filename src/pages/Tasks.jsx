import TaskCard from "../components/TaskCard";
const Tasks = ({tasks}) => {
  
    return (
      <div className="p-6">
        <h1 className="text-3xl font-bold">Tasks</h1>
        <div className="mt-5">
          {tasks.length!=0 ? tasks.map((task) => (
            <div className="flex flex-col justify-between min-h-full py-3">      
                   <TaskCard key={task.id} task={task} title={task.title} status={task.status} assignee={task.id}></TaskCard>
</div>
          )):<></>}
        </div>
      </div>
    );
  };
  
  export default Tasks;
  