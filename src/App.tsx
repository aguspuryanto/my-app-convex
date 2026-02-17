import "./App.css";
import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";

function App() {
  const tasks = useQuery(api.tasks.getAllOpenTasks);
  const createTask = useMutation(api.tasks.createTask);
  const completeTask = useMutation(api.tasks.setTaskCompleted);

  if (!tasks) {
    return "Loading...";
  }

  // Handle adding a new task
  const handleAddTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(e.currentTarget.task.value);
    createTask({ text: e.currentTarget.task.value });
  };

  // Handle completing a task
  const handleCompleteTask = (taskId: string) => {
    completeTask({ taskId: taskId as any, isCompleted: true });
  };
  
  return (
    <div className="App">
      <h1>My Tasks</h1>
      {/* create a form to add a new task */}
      <form onSubmit={handleAddTask}>
        <input type="text" name="task" />
        <button type="submit" className="btn">Add</button>
      </form>
      
      <ul>
        {tasks?.map(({ _id, text, isCompleted }) => 
          <li key={_id} className="task">
            {text} 
            {isCompleted ? "✅" : "❌"}
            {!isCompleted && <button onClick={() => handleCompleteTask(_id)} className="btn">Complete</button>}
          </li>
        )}
      </ul>
    </div>
  );
}

export default App;