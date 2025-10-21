import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add,remove,change } from "./appReducer";
export default function TodoApp(){
  const todos = useSelector((state)=>state.todo.todo)
const dispatch =useDispatch()
const [data,setData]=useState("")
const [isEdit,setisEdit]=useState(null)

const handleEdit = (index)=>{
  setisEdit(index)

setData(todos[index].todo)

}

return(
  <>

  <input type="text" 
  className="border"
  value={data}
  onChange={(e)=>setData(e.target.value)}
  />
      
  <button
  className="border"
  
  onClick={()=>{
    if(data.trim().length === 0 )return
    if(isEdit !== null){
      dispatch(change({index:isEdit, newValue:data})),setData(""),setisEdit(null)}
      else{
        if(data.trim().length === 0 )return
  dispatch(add({id:Date.now(),todo:data})),setData("")}


}

    }


    
    
    >{isEdit !== null ? "edit" : "Add"}</button>
{
  todos.map((item,index)=><h5 key={item.id}>{item.todo}
  <button onClick={()=>handleEdit(index)}
  className="border m-10"
  >edit</button>
  
  <button 
  className="border m-10"
  
  onClick={()=>dispatch(remove(index))}>remove</button></h5>)
}
</>
)
}
