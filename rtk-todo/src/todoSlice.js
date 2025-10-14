import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tasks: [],
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push({
        id: new Date(),
        text: action.payload,
      });
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((item) => item.id !== action.payload);
    },
    editTask: (state, action) => {
        const {id , text} = action.payload;
        const task = state.tasks.find(item=>item.id == id);
        if(task){
            task.text = text;
        }
    },
  },
});

export const {addTask ,deleteTask ,editTask} = todoSlice.actions;
export default todoSlice.reducer;