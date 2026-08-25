import { useState } from "react";
import { IoAddCircle } from "react-icons/io5";
function AddTodo({onNewItem}) { 

  const [todoName,settodoName]=useState();
  const [dueDate,setdueDate]=useState();

  const handleOnName = (event)=>{
    settodoName(event.target.value)


  }

  const handleOnDate = (event)=>{
    setdueDate(event.target.value)

  }

  const handleAddButtonClicked = ()=>{
    onNewItem(todoName,dueDate)
    setdueDate("");
    settodoName("");
  }

  return (
    <div className="container text-center">
      <div className="row">
        <div className="col-5">
          
          <input type="text" placeholder="Enter Todo Here"  value={todoName} onChange={handleOnName}/>
        </div>

        <div className="col-4">
          <input type="date" onChange={handleOnDate} value={dueDate} />
        </div>

        <div className="col-2">
          <button type="button" className="btn btn-success" onClick={handleAddButtonClicked}>
            <IoAddCircle />
          </button>
        </div>
      </div>
    </div>
  );
}


export default AddTodo;