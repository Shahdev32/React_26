import { FaDeleteLeft } from "react-icons/fa6";
function TodoItem({ todoName, todoDate, onDeleteClick }) {
  return (
    <div className="container text-center">
      <div className="row">
        <div className="col-5">
          {todoName}
        </div>

        <div className="col-4">
          {todoDate}
        </div>

        <div className="col-2">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onDeleteClick(todoName)}
          >
           <FaDeleteLeft />   
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;