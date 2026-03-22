import { useState } from 'react';
import '../style/Task.css'
import { useNavigate } from 'react-router-dom';
function AddTask(){
  const [taskData,setTaskData]=useState();
  const navigate=useNavigate();
  const handleAddTask=async ()=>{
    console.log(taskData)
    let result=await fetch('http://localhost:3200/add-task',{
      method:'POST',
      body:JSON.stringify(taskData),
      headers:{
        'Content-Type':'application/json'
      }
    })
    result = await result.json();
    if(result){
      navigate("/")
      console.log("data stored")
    }
    }
  return(
    <div className="container">
    <h1> add-new-task</h1>
    <label htmlFor="">Title</label>
    <input onChange={(event)=>setTaskData({...taskData, title: event.target.value})} type="text" name="title" placeholder="enter task title"/>
    <label  htmlFor="">Description</label>
    <textarea rows={4} onChange={(event)=>setTaskData({...taskData, description: event.target.value})} type="text" name="description" placeholder="enter task description"></textarea>
    <button  onClick={handleAddTask} className="submit">Add new task</button>
    </div>
  )
}
export default AddTask;