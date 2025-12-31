import AddTodo from "./assets/components/AddTodo";
import AppName from "./assets/components/AppName";
import "./App.css";
import Todoitems from "./assets/components/Todoitems";
import WelcomeMessage from "./assets/components/WelcomeMessage";
import { useReducer } from "react";
import { TodoItemsContext } from "./assets/store/todo-items-store";

// Reducer function
const todoItemReducer = (currTodoItems, action) => {
  let newTodoItems = currTodoItems;

  if (action.type === "NEW_ITEM") {
    newTodoItems = [
      ...currTodoItems,
      { name: action.payload.itemName, dueDate: action.payload.itemDueDate },
    ];
  } else if (action.type === "DELETE_ITEM") {
    newTodoItems = currTodoItems.filter(
      (item) => item.name !== action.payload.itemName
    );
  }

  return newTodoItems;
};

function App() {
  const [todoItems, dispatchTodoItems] = useReducer(todoItemReducer, []);

  // Add item
  const addNewItem = (itemName, itemDueDate) => {
    const newItemAction = {
      type: "NEW_ITEM", // ✅ fixed case
      payload: {
        itemName,
        itemDueDate,
      },
    };
    dispatchTodoItems(newItemAction);
  };

  // Delete item
  const deleteItem = (todoItemName) => {
    const deleteItemAction = {
      type: "DELETE_ITEM", // ✅ fixed spelling
      payload: {
        itemName: todoItemName,
      },
    };
    dispatchTodoItems(deleteItemAction);
  };

  return (
    <TodoItemsContext.Provider
      value={{
        todoItems,
        addNewItem,
        deleteItem,
      }}
    >
      <center className="todo-container">
        <AppName />
        {/* ✅ Pass function correctly */}
        <AddTodo onNewItem={addNewItem} />
        <WelcomeMessage />
        <Todoitems />
      </center>
    </TodoItemsContext.Provider>
  );
}

export default App;

