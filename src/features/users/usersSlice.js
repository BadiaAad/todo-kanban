
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../services/api";

export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const res = await api.get("/users");
  return res.data;
});

const usersSlice = createSlice({
  name: "users",
  initialState: { items: [] },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.items = action.payload;
    });
  }
});

export default usersSlice.reducer;