import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, edit,remove  } from "./appReducer";

export default function App() {
  const [data, setData] = useState("");
  const [editId, setEditId] = useState(null);
  const dispatch = useDispatch();


  const todos = useSelector((state) => state.todo.todo);

  const handleEdit = (item) => {
    setData(item.todo);
    setEditId(item.id);
  };

  const handleAdd = () => {
    if (editId !== null) {
  
      dispatch(edit({ id: editId, newTodo: data }));
      setEditId(null);
      setData("");
    } else {
    
      dispatch(add({ id: Date.now(), todo: data }));
      setData("");
    }
  };
  const handleRemove=(id)=>{
dispatch(remove(id))
  }

  return (
    <>
      <input
        type="text"
        className="border m-3"
        value={data}
        onChange={(e) => setData(e.target.value)}
      />
      <button className="border m-3" onClick={handleAdd}>
        {editId !== null ? "Update" : "Add"}
      </button>

      {todos.map((item) => (
        <div key={item.id}>
          {item.todo}
          <button className="border m-2" onClick={() => handleEdit(item)}>
           Edit
          </button>
          <button className="border m-2" onClick={() => handleRemove(item.id)}>
           Remove
          </button>

        </div>
      ))}
    </>
  );
}
