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
    if(data.trim() === "")return;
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
<p>This is <i>italic</i> text.</p>
<p>This is <em>emphasized</em> text.</p>
<p>This is <u>underlined</u> text.</p>
<p>This is <mark>highlighted</mark> text.</p>
<p>The old price was <del>$50</del> now only $30!</p>
<p>The new price is <ins>$30</ins>.</p>
<blockquote>
  “The only way to do great work is to love what you do.”
  - Steve Jobs
</blockquote>
<p>Steve Jobs once said, <q>Stay hungry, stay foolish.</q></p>


    </>
  );
}
