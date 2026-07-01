import { useState } from "react";
 function App(){
  const[todoList, setTodoList] = useState([]);
  const[newTask, setnewTask] = useState("");
  
  
  const handleChange = (e) =>{
    setnewTask(e.target.value);
     // setstate accept value
  };
  
  
  const addTask = () =>{
    if(newTask.trim() === "") return;
    
    const newTodoList = [...todoList, newTask];
    setTodoList(newTodoList);
    setnewTask("");
  } 
   
  const deleteTask =(taskName)=>{
    const newTodoList= todoList.filter((task) => {
      if(task === taskName){
        return false;
      }else{
        return true;
      }
    });
     setTodoList(newTodoList)
  };
  return(
    <div className="App">
      <h1>Task Flow</h1>
      <div>
      <input 
      type="text" 
      value={newTask}
      onChange={handleChange} />
      
      </div>
      <div className="addTask ">
        <button onClick={addTask}>
          Addtask
        </button></div>
      <div>
        {todoList.map((task) => {
        return( <div>
             <h1>{task}</h1>
             <button onClick={() => deleteTask(task)}> x </button>
         </div>
        );
      })}
      </div>
      </div>
  );
}
export default App;
