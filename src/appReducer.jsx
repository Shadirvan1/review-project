import {configureStore, createSlice} from "@reduxjs/toolkit";
import logger from "redux-logger"
const todoApp = createSlice({
  name:"todo",
  initialState:{todo:[]},
  reducers:{

    add:(state,action)=>{state.todo.push(action.payload)},
    remove:(state,action)=>{state.todo  = state.todo.filter((item,index)=>index !== action.payload)},
   change:(state,action)=>{
const {index , newValue}=action.payload;
if(state.todo[index]){
  state.todo[index].todo = newValue;
}



   }
  }
}) 
export const {add,remove,change}=todoApp.actions

const store = configureStore({
  reducer:{
    todo:todoApp.reducer
  },
  middleware:(middleware)=>middleware().concat(logger)

  })
  export default store;
