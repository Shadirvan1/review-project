import {configureStore, createSlice} from "@reduxjs/toolkit"

const todo=createSlice({
name:"todo",
initialState:{todo:[]},
reducers:{
  add:(state,action)=>{
    
   state.todo.push(action.payload)

  },
edit: (state, action) => {
      const { id, newTodo } = action.payload;
      const item = state.todo.find((t) => t.id === id);
      if (item) item.todo = newTodo;
    },
    
    remove:(state,action)=>{
     state.todo =  state.todo.filter((item)=>item.id !== action.payload ) 
    }
    
  },
}

)
export const {add , edit,remove}=todo.actions

const store = configureStore({
reducer:{todo:todo.reducer}
})
export default store;