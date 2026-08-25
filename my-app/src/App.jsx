import { useState, useRef } from "react";
import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";
import TodoItems from "./components/TodoItems";
import Welcome from "./components/Welcome";
import { TodoItemsContext } from "./store/todo-item-store";

function App() {
  const [todoItems, setTodoItems] = useState([]);

  const noofUpdates = useRef(0);

  const handleonNewItem = (itemName, itemDueDate) => {
    console.log(
      `New Item Added: ${itemName} DueDate: ${itemDueDate}`
    );

    noofUpdates.current += 1;

    console.log(`No of Updates are: ${noofUpdates.current}`);

    const newTodoItem = {
      name: itemName,
      dueDate: itemDueDate,
    };

    setTodoItems((currentItems) => [
      ...currentItems,
      newTodoItem,
    ]);
  };

  const handleDelete = (todoItemName) => {
    const newTodoItems = todoItems.filter(
      (item) => item.name !== todoItemName
    );

    setTodoItems(newTodoItems);
  };


  //const defaultTodoItem = [{name:"Buy Ghee", dueDate:"Today"}]




  return (
    <TodoItemsContext.Provider value={[]}>
    <center className="todo-center">

      <AppName />

      <AddTodo onNewItem={handleonNewItem} />

      {todoItems.length === 0 && <Welcome />}

      <div className="todo-items">
        <TodoItems
          todoItems={todoItems}
          onDeleteClick={handleDelete}
        />
      </div>
    </center>
    </TodoItemsContext.Provider>
  );
}

export default App; 
