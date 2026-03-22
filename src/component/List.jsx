import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import '../style/list.css'
function List() {
  const [taskData, setTaskData] = useState([]);

  useEffect(() => {
    getListData();
  }, []);

  const getListData = async () => {
    try {
      const response = await fetch("http://localhost:3200/task");
      const list = await response.json();
      console.log(list);
      if (list.success || list.sucessfull || list.sucess) {
        setTaskData(list.result || []);
      } else {
        setTaskData([]);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setTaskData([]);
    }
  };

  const deleteTask=async(id)=>{
    let item=await fetch ('http://localhost:3200/delete/'+id,{method:'delete'});
    item= await item.json();
    if(item.sucessfull || item.sucess ){
      getListData()
    }

  }

  return (
    <div>
      <h1>Task List</h1>
      <ul className="task-list">
        <li className="list-header">S.No</li>
        <li className="list-header">Title</li>
        <li className="list-header">Description</li>
         <li className="list-header">Action</li>
        {taskData &&
          taskData.map((item,index) =>(
            <Fragment key={item._id}>
             <li className="list-item">{index+1}</li>
        <li className="list-item">{item.title}</li>
        <li className="list-item">{item.description}</li>
        <li className="list-item"><button onClick={()=>deleteTask(item._id)} className="delete-item">Delete</button>
         <Link to={"/update/"+item._id} className="update-item">Update</Link>
        </li>
            </Fragment>
          ))}
      </ul>
    </div>
  );
}

export default List;