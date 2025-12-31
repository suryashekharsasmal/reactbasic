

import TodoItem from "./TodoItem";
import { TodoItemsContext } from "../store/todo-items-store";
import { useContext } from "react";

function Todoitems() {
  const { todoItems, deleteItem } = useContext(TodoItemsContext);

  return (
    <div>
      {todoItems.map((item) => (
        <TodoItem
          key={item.name}
          todoName={item.name}
          todoDate={item.dueDate}
          onDeleteClick={() => deleteItem(item.name)}
        />
      ))}
    </div>
  );
}

export default Todoitems;
