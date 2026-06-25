import { useState } from "react";
import "./index.css";

function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);


  const addTask = () => {

    if (task.trim() !== "") {

      setTasks([
        ...tasks,
        {
          text: task,
          done: false
        }
      ]);

      setTask("");

    }

  };


  const completeTask = (index) => {

    const updatedTasks = tasks.map((item, i) => {

      if (i === index) {
        return {
          ...item,
          done: !item.done
        };
      }

      return item;

    });


    setTasks(updatedTasks);

  };


  const deleteTask = (index) => {

    const updatedTasks = tasks.filter(
      (_, i) => i !== index
    );

    setTasks(updatedTasks);

  };


  return (

    <div className="container">


      <h1>TaskFlow</h1>

      <p>
        Smart Task Management Application
      </p>


      <h3>
        Total Tasks: {tasks.length}
      </h3>



      <div className="inputBox">


        <input

          type="text"

          placeholder="Enter your task"

          value={task}

          onChange={(e)=>setTask(e.target.value)}

        />


        <button onClick={addTask}>
          Add
        </button>


      </div>



      <div className="taskList">


        {tasks.map((item,index)=>(


          <div className="task" key={index}>


            <p

              onClick={()=>completeTask(index)}

              className={item.done ? "completed" : ""}

            >

              {item.text}

            </p>



            <button

              onClick={()=>deleteTask(index)}

            >

              Delete

            </button>


          </div>


        ))}


      </div>


    </div>

  );

}


export default App;