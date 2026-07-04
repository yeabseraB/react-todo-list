import { useState, useEffect } from "react";
import './App.css';
 function App(){
  const[todoList, setTodoList] = useState([]);
  const[newTask, setnewTask] = useState("");
  useEffect(()=>{
    const savedTodos = localStorage.getItem("todos");
    
    if (savedTodos){
      setTodoList(JSON.parse(savedTodos));
    }
  }, []);
  useEffect(()=>{
    localStorage.setItem("todos" , JSON.stringify(todoList));
  },[todoList]);
  
  const handleChange = (e) =>{
    setnewTask(e.target.value);
     // setstate accept value
  };
  
  
  const addTask = () =>{
    if(newTask.trim() === "") return;
    setnewTask("");
    const task ={
      id: todoList.length==0 ? 1: todoList[todoList.length - 1].id + 1,
      taskName:newTask,
      completed : false
    };
    setTodoList([...todoList, task]);
  }; 
  const completeTask =(id)=>{
    setTodoList(todoList.map((task)=>{
      if(task.id === id)
        return {...task, completed: !task.completed};
      return task;
    }))
      
  }
   
  const deleteTask =(id)=>{
    setTodoList(todoList.filter((task) => task.id !== id));
  };
 
  return(
    <div className="app-container">
      <h1 className="title">Task Flow</h1>
      <div className="input-section">
      <input
      className="task-input" 
      type="text" 
      value={newTask}
      onChange={handleChange}
      placeholder="Enter task..."
      />
      
      <button className="add-btn" onClick={addTask}>
          Add Task
        </button>
        </div>
      <div className="task-list">
        {todoList.map((task) => (
         <div
            key={task.id}
            className={`task-card ${task.completed ? "completed" : ""}`}
          >
             <h2 className="task-text">{task.taskName}</h2>
           <div className="task-actions">
             <button 
             className="complete-btn"
             onClick={()=> completeTask(task.id)}
             >
              {task.completed ? "undo" : "complete"}
              </button>
             <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
              >
                X
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
