import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../services/api";

export const fetchTasks = createAsyncThunk("tasks/fetch", async () => {
  const res = await api.get("/tasks");
  return res.data;
});

export const addTask = createAsyncThunk("tasks/add", async (task) => {
  const res = await api.post("/tasks", task);
  return res.data;
});

export const updateTask = createAsyncThunk("tasks/update", async (task) => {
  const res = await api.put(`/tasks/${task.id}`, task);
  return res.data;
});

export const deleteTask = createAsyncThunk("tasks/delete", async (id) => {
  await api.delete(`/tasks/${id}`);
  return id;
});

const tasksSlice = createSlice({
  name: "tasks",
  initialState: { items: [] },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.items.findIndex(t => t.id === action.payload.id);
        state.items[index] = action.payload;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter(t => t.id !== action.payload);
      });
  }
});

export default tasksSlice.reducer;