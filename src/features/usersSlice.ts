import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAllUsersWithPage, getUserById } from "../services/users.services";
import type {
  PaginatedUsers,
  User,
  UserSearchParams,
} from "../types/user.types";

interface UsersState {
  result: PaginatedUsers | null;
  selectedUser: User | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: UsersState = {
  result: null,
  selectedUser: null,
  isLoading: false,
  error: null,
};

export const fetchUsers = createAsyncThunk<
  PaginatedUsers,
  UserSearchParams,
  { rejectValue: string }
>("users/fetchPage", async (params, { rejectWithValue }) => {
  try {
    return await getAllUsersWithPage(params);
  } catch (error) {
    return rejectWithValue(
      error instanceof Error
        ? error.message
        : "Gagal memuat data user dari server!",
    );
  }
});

export const fetchUserById = createAsyncThunk<
  User,
  string,
  { rejectValue: string }
>("users/fetchUser", async (id, { rejectWithValue }) => {
  try {
    return await getUserById(id);
  } catch (error) {
    return rejectWithValue(
      error instanceof Error
        ? error.message
        : "gagal memuat user detail dari server",
    );
  }
});

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.result = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          action.payload ??
          action.error.message ??
          "Gagal memuat data user dari server!";
      })
      .addCase(fetchUserById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedUser = action.payload;
      });
  },
});

export default usersSlice.reducer;
