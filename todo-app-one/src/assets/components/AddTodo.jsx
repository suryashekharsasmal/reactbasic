


// import { useRef } from "react";
// import { BsPersonAdd } from "react-icons/bs";

// function AddTodo({ onNewItem }) {
//   const todoNameElement = useRef();
//   const dueDateElement = useRef();

//   const handleAddButtonClicked = (event) => {
//     event.preventDefault(); // Stop page reload

//     const todoName = todoNameElement.current.value.trim();
//     const dueDate = dueDateElement.current.value;

//     if (todoName === "" || dueDate === "") {
//       alert("Please enter both Todo name and date!");
//       return;
//     }

//     onNewItem(todoName, dueDate);

//     // clear inputs after adding
//     todoNameElement.current.value = "";
//     dueDateElement.current.value = "";
//   };

//   return (
//     <div className="container text-center">
//       <form className="row S-row" onSubmit={handleAddButtonClicked}>
//         <div className="col-6">
//           <input
//             type="text"
//             ref={todoNameElement}
//             placeholder="Enter TODO here"
//             className="form-control"
//           />
//         </div>

//         <div className="col-4">
//           <input
//             type="date"
//             ref={dueDateElement}
//             className="form-control"
//           />
//         </div>

//         <div className="col-2">
//           <button type="submit" className="btn btn-success S-button">
//             <BsPersonAdd /> Add
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

// export default AddTodo;

import { useRef } from "react";
import { BsPersonAdd } from "react-icons/bs";

function AddTodo({ onNewItem }) {
  const todoNameElement = useRef();
  const dueDateElement = useRef();

  const handleAddButtonClicked = (event) => {
    event.preventDefault(); // Stop page reload

    const todoName = todoNameElement.current.value.trim();
    const dueDate = dueDateElement.current.value;

    if (todoName === "" || dueDate === "") {
      alert("Please enter both Todo name and date!");
      return;
    }

    // Call parent function
    onNewItem(todoName, dueDate);

    // clear inputs after adding
    todoNameElement.current.value = "";
    dueDateElement.current.value = "";
  };

  return (
    <div className="container text-center">
      <form className="row S-row" onSubmit={handleAddButtonClicked}>
        <div className="col-6">
          <input
            type="text"
            ref={todoNameElement}
            placeholder="Enter TODO here"
            className="form-control"
          />
        </div>

        <div className="col-4">
          <input
            type="date"
            ref={dueDateElement}
            className="form-control"
          />
        </div>

        <div className="col-2">
          <button type="submit" className="btn btn-success S-button">
            <BsPersonAdd /> Add
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddTodo;


