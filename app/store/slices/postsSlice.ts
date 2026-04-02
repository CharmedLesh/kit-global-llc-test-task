import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PostFilters } from "~/types";

interface PostsState {
  filters: PostFilters;
}

const initialState: PostsState = {
  filters: {
    search: "",
    myPostsOnly: false,
  },
};

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    setSearchFilter(state, action: PayloadAction<string>) {
      state.filters.search = action.payload;
    },
    setMyPostsOnly(state, action: PayloadAction<boolean>) {
      state.filters.myPostsOnly = action.payload;
    },
    resetFilters(state) {
      state.filters = { search: "", myPostsOnly: false };
    },
  },
});

export const { setSearchFilter, setMyPostsOnly, resetFilters } =
  postsSlice.actions;

export default postsSlice.reducer;
