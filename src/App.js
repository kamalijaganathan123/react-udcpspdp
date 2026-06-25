import React, { useState, useEffect } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [todo, setTodo] = useState([]);
  const [editIndex, setEditIndex] = useState(-1);

  useEffect(() => {
    console.log(todo);
  }, [todo]);

  const addOrUpdate = () => {
    if (input.trim() === "") return;

    if (editIndex === -1) {
      setTodo([...todo, input]);
    } else {
      const updatedTodo = [...todo];
      updatedTodo[editIndex] = input;
      setTodo(updatedTodo);
      setEditIndex(-1);
    }

    setInput("");
  };

  const editTodo = (index) => {
    setInput(todo[index]);
    setEditIndex(index);
  };

  const deleteTodo = (index) => {
    const updatedTodo = todo.filter((_, i) => i !== index);
    setTodo(updatedTodo);
  };

  return (
    <div>
      <h1>TODO </h1>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={addOrUpdate}>
        {editIndex === -1 ? "submit" : "Update"}
      </button>

      <h3>My List</h3>

      {todo.map((item, index) => (
        <div key={index}>
          {index + 1}. {item}

          <button onClick={() => editTodo(index)}>
            Edit
          </button>

          <button onClick={() => deleteTodo(index)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}